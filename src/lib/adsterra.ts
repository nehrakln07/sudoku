/**
 * Adsterra loader. `runAdsterra` is serialised into an inline script by the base layout (the same pattern as the
 * language banner), so it must stay self-contained: no imports, no references to anything outside its own body.
 * The decision logic lives in `adsterraDecision` so it can be unit-tested.
 */

export interface AdsterraClientConfig {
  banner: { enabled: boolean; key: string; src: string; width: number; height: number } | null;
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

  function add(src: string, parent: Element): void {
    const script = document.createElement('script');
    script.async = true;
    script.src = src;
    script.setAttribute('data-cfasync', 'false');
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
    // The banner script reads a global, so only one banner can run per page: use the first container that is visible.
    if (config.banner && config.banner.enabled) {
      const banner = config.banner;
      const slots = Array.from(document.querySelectorAll<HTMLElement>('[data-adx="banner"]'));
      const target = slots.find(visible);
      slots.forEach((el) => {
        const slot = el.closest<HTMLElement>('.adx-slot');
        if (el !== target && slot) slot.hidden = true;
      });
      if (target) {
        const options = document.createElement('script');
        options.text = 'atOptions = ' + JSON.stringify({ key: banner.key, format: 'iframe', height: banner.height, width: banner.width, params: {} }) + ';';
        win.atOptions = undefined;
        target.appendChild(options);
        add(banner.src, target);
      }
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

  // After the page has loaded and the browser is idle, so ads never compete with the game for the first paint.
  const kickoff = () => {
    const idle = (window as unknown as { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => void }).requestIdleCallback;
    if (idle) idle(start, { timeout: 3000 });
    else setTimeout(start, 1500);
  };
  if (document.readyState === 'complete') kickoff();
  else window.addEventListener('load', kickoff, { once: true });
}
