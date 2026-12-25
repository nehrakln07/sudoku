/**
 * Adsterra loader. `runAdsterra` is serialised into an inline script by the base layout (the same pattern as the
 * language banner), so it must stay self-contained: no imports, no references to anything outside its own body.
 * The decision logic lives in `adsterraDecision` so it can be unit-tested.
 */

export interface AdsterraClientConfig {
  banner: { enabled: boolean; key: string; src: string; width: number; height: number } | null;
  /** Other banner sizes, by the name a slot gives in data-adx-size. A slot whose size is missing here is collapsed. */
  banners?: Record<string, { key: string; src: string; width: number; height: number }> | null;
  native: { enabled: boolean; key: string; src: string } | null;
  popunder: string | null;
  socialBar: string | null;
}

export interface DecisionInput {
  /** IANA time zone of the visitor, e.g. "Europe/Berlin". */
  timeZone: string;
  /** Result of the TCF API, or null when the page has no consent management platform. */
  tcf: { gdprApplies?: boolean; purposeConsent?: Record<string, boolean>; eventStatus?: string } | null;
}

/**
 * Whether Adsterra may load. Outside Europe it loads. In Europe (Europe/* plus the Atlantic zones of Iceland, the
 * Canaries, the Azores, Madeira and the Faroes) it loads only when a consent platform exists and reports a choice
 * that allows storing information on the device (TCF purpose 1) and selecting basic ads (purpose 2). A time zone is
 * only an approximation of where the visitor is, so this errs on the side of not loading (an unknown zone counts
 * as Europe).
 *
 * Self-contained on purpose: it is serialised into the inline script together with `runAdsterra`.
 */
export function adsterraDecision(input: DecisionInput): boolean {
  const inEurope = !input.timeZone || /^(Europe\/|Atlantic\/(Reykjavik|Canary|Azores|Madeira|Faroe)$)/.test(input.timeZone);
  if (!inEurope) return true;
  const tcf = input.tcf;
  if (!tcf) return false;
  if (tcf.gdprApplies === false) return true;
  const consent = tcf.purposeConsent ?? {};
  const decided = tcf.eventStatus === 'useractioncomplete' || tcf.eventStatus === 'tcloaded';
  return decided && consent['1'] === true && consent['2'] === true;
}

export function runAdsterra(config: AdsterraClientConfig, decide: (input: DecisionInput) => boolean): void {
  const win = window as unknown as {
    atOptions?: unknown;
    __tcfapi?: (command: string, version: number, callback: (data: DecisionInput['tcf'], ok: boolean) => void) => void;
  };

  function add(src: string, parent: Element, done?: () => void): void {
    const script = document.createElement('script');
    script.async = true;
    script.src = src;
    script.setAttribute('data-cfasync', 'false');
    if (done) {
      script.onload = done;
      script.onerror = done;
    }
    parent.appendChild(script);
  }

  function visible(el: HTMLElement): boolean {
    return el.offsetParent !== null || getComputedStyle(el).position === 'fixed';
  }

  function hideAll(): void {
    document.querySelectorAll<HTMLElement>('.adx-slot').forEach((el) => {
      el.hidden = true;
    });
  }

  function load(): void {
    // The banner script reads a global (atOptions), so banners load one after another: set the options, load the
    // script, and only start the next banner once it has finished (or after a long safety timeout: a script that is
    // merely slow must not be overtaken, or it would read the next banner's options). Containers that are hidden
    // by CSS (the desktop sidebar on a phone, the phone slot on a desktop) are skipped and collapsed.
    const banners = config.banners || {};
    if ((config.banner && config.banner.enabled) || Object.keys(banners).length) {
      const defaultBanner = config.banner && config.banner.enabled ? config.banner : null;
      const pick = (el: HTMLElement) => {
        const size = el.getAttribute('data-adx-size');
        return size ? banners[size] || null : defaultBanner;
      };
      const slots = Array.from(document.querySelectorAll<HTMLElement>('[data-adx="banner"]'));
      const queue = slots.filter((el) => visible(el) && pick(el));
      slots.forEach((el) => {
        const slot = el.closest<HTMLElement>('.adx-slot');
        if (queue.indexOf(el) < 0 && slot) slot.hidden = true;
      });
      const next = (): void => {
        const target = queue.shift();
        if (!target) return;
        const banner = pick(target)!;
        const options = document.createElement('script');
        options.text = 'atOptions = ' + JSON.stringify({ key: banner.key, format: 'iframe', height: banner.height, width: banner.width, params: {} }) + ';';
        win.atOptions = undefined;
        target.appendChild(options);
        let advanced = false;
        const advance = (): void => {
          if (advanced) return;
          advanced = true;
          next();
        };
        add(banner.src, target, advance);
        setTimeout(advance, 10000);
      };
      next();
    }
    if (config.native && config.native.enabled) {
      const native = document.querySelector<HTMLElement>('[data-adx="native"]');
      if (native) add(config.native.src, native);
    }
    if (config.popunder) add(config.popunder, document.body);
    if (config.socialBar) add(config.socialBar, document.body);
  }

  function start(): void {
    const timeZone = (() => {
      try {
        return Intl.DateTimeFormat().resolvedOptions().timeZone || '';
      } catch {
        return '';
      }
    })();
    const finish = (tcf: DecisionInput['tcf']) => {
      if (decide({ timeZone, tcf })) load();
      else hideAll();
    };
    // Outside Europe no consent answer is needed, so do not wait for one (a consent platform that is slow or blocked
    // would only delay the ads). Europe falls through to the TCF check below.
    if (decide({ timeZone, tcf: null })) {
      load();
      return;
    }
    if (typeof win.__tcfapi !== 'function') {
      finish(null);
      return;
    }
    let done = false;
    win.__tcfapi('addEventListener', 2, (data, ok) => {
      if (!ok || !data || done) return;
      const status = (data as { eventStatus?: string }).eventStatus;
      if (status !== 'useractioncomplete' && status !== 'tcloaded') return;
      done = true;
      const raw = data as unknown as { gdprApplies?: boolean; purpose?: { consents?: Record<string, boolean> } };
      finish({ gdprApplies: raw.gdprApplies, purposeConsent: raw.purpose?.consents ?? {}, eventStatus: status });
    });
    setTimeout(() => {
      if (!done) {
        done = true;
        finish(null);
      }
    }, 4000);
  }

  // Once the page is parsed and the browser is idle, so ads never compete with the game for the first paint. This
  // deliberately does not wait for the window `load` event: that event also waits for every third-party request, and
  // where Google's hosts (Tag Manager, AdSense) are blocked, as in mainland China, those requests hang and `load`
  // can be delayed for a minute or more, or until the visitor has left.
  const kickoff = () => {
    const idle = (window as unknown as { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => void }).requestIdleCallback;
    if (idle) idle(start, { timeout: 3000 });
    else setTimeout(start, 1500);
  };
  if (document.readyState !== 'loading') kickoff();
  else document.addEventListener('DOMContentLoaded', kickoff, { once: true });
}
