import { afterEach, describe, expect, it, vi } from 'vitest';
import { ADSTERRA } from '../../config';
import { adsterraDecision, runAdsterra, type AdsterraClientConfig } from '../adsterra';

describe('adsterraDecision (consent gating)', () => {
  it.each(['America/New_York', 'Asia/Kolkata', 'Asia/Tokyo', 'Australia/Sydney', 'Africa/Cairo', 'America/Sao_Paulo'])('loads outside Europe (%s)', (timeZone) => {
    expect(adsterraDecision({ timeZone, tcf: null })).toBe(true);
  });

  it.each(['Europe/Berlin', 'Europe/London', 'Europe/Zurich', 'Atlantic/Reykjavik', 'Atlantic/Canary', 'Atlantic/Azores'])('does not load in Europe without a consent platform (%s)', (timeZone) => {
    expect(adsterraDecision({ timeZone, tcf: null })).toBe(false);
  });

  it('does not load in Europe while the visitor has not chosen', () => {
    expect(adsterraDecision({ timeZone: 'Europe/Paris', tcf: { gdprApplies: true, purposeConsent: { '1': true, '2': true }, eventStatus: 'cmpuishown' } })).toBe(false);
  });

  it('does not load in Europe when consent for storage or basic ads is missing', () => {
    const base = { timeZone: 'Europe/Paris', tcf: { gdprApplies: true, eventStatus: 'useractioncomplete' } };
    expect(adsterraDecision({ ...base, tcf: { ...base.tcf, purposeConsent: { '1': true, '2': false } } })).toBe(false);
    expect(adsterraDecision({ ...base, tcf: { ...base.tcf, purposeConsent: { '1': false, '2': true } } })).toBe(false);
    expect(adsterraDecision({ ...base, tcf: { ...base.tcf, purposeConsent: {} } })).toBe(false);
  });

  it('loads in Europe once the visitor consented to purposes 1 and 2', () => {
    expect(adsterraDecision({ timeZone: 'Europe/Paris', tcf: { gdprApplies: true, purposeConsent: { '1': true, '2': true }, eventStatus: 'useractioncomplete' } })).toBe(true);
  });

  it('loads when the consent platform says GDPR does not apply', () => {
    expect(adsterraDecision({ timeZone: 'Europe/Paris', tcf: { gdprApplies: false, eventStatus: 'tcloaded' } })).toBe(true);
  });

  it('errs on the side of not loading when the time zone is unknown', () => {
    expect(adsterraDecision({ timeZone: '', tcf: null })).toBe(false);
  });
});

describe('serialisation', () => {
  // The base layout serialises both functions with toString() into an inline script, where nothing from this module exists.
  it('adsterraDecision works with no outer scope', () => {
    const standalone = new Function(`return (${adsterraDecision.toString()})`)() as typeof adsterraDecision;
    expect(standalone({ timeZone: 'Europe/Berlin', tcf: null })).toBe(false);
    expect(standalone({ timeZone: 'Asia/Tokyo', tcf: null })).toBe(true);
  });

  it('runAdsterra only references browser globals', () => {
    const standalone = new Function(`return (${runAdsterra.toString()})`)();
    expect(typeof standalone).toBe('function');
  });
});

/** A just-enough DOM to watch what the loader does. */
type Child = { src?: string; text?: string; onload?: () => void; onerror?: () => void };

function fakeDom(options: { visible: Record<string, boolean>; hasNative?: boolean; autoLoad?: boolean; filled?: boolean }) {
  const appended: Array<{ parent: string; src?: string; text?: string }> = [];
  /** Scripts waiting for their onload when autoLoad is off. */
  const pending: Array<() => void> = [];
  /** onerror handlers of the scripts added so far, so a test can make one fail. */
  const errors: Array<() => void> = [];
  const slots: Record<string, { hidden: boolean }> = {};
  const mk = (name: string, visible: boolean, size?: string) => ({
    name,
    getAttribute: (attr: string) => (attr === 'data-adx-size' ? (size ?? null) : null),
    hidden: false,
    offsetParent: visible ? {} : null,
    closest: () => slots[name]!,
    /** Whether the ad put anything (an iframe, native markup) into the container. */
    querySelector: () => (options.filled === false ? null : {}),
    appendChild(child: Child) {
      appended.push({ parent: name, src: child.src, text: child.text });
      if (child.src && child.onerror) errors.push(child.onerror);
      if (child.src && child.onload) {
        if (options.autoLoad === false) pending.push(child.onload);
        else child.onload();
      }
    },
  });
  const boxes = {
    side: mk('side', options.visible.side ?? false),
    below: mk('below', options.visible.below ?? false),
    end: mk('end', options.visible.end ?? true),
    native: mk('native', true),
    leader: mk('leader', options.visible.leader ?? false, 'leader'),
    mystery: mk('mystery', options.visible.mystery ?? false, 'unknown'),
  };
  for (const name of Object.keys(boxes)) slots[name] = { hidden: false };
  const body = {
    appendChild(child: Child) {
      appended.push({ parent: 'body', src: child.src });
      if (child.onerror) errors.push(child.onerror);
      if (child.onload && options.autoLoad !== false) child.onload();
    },
  };
  const document = {
    readyState: 'complete',
    body,
    createElement: (): Child & { setAttribute(): void } => ({ setAttribute() {} }),
    querySelectorAll: (selector: string) => {
      if (selector === '[data-adx="banner"]') return [boxes.side, boxes.below, boxes.end, boxes.leader, boxes.mystery];
      if (selector === '.adx-slot') return Object.values(slots);
      return [];
    },
    querySelector: (selector: string) => (selector === '[data-adx="native"]' && options.hasNative !== false ? boxes.native : null),
  };
  return { document, appended, slots, pending, errors };
}

describe('runAdsterra', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.useRealTimers();
  });

  const config: AdsterraClientConfig = {
    banner: { enabled: true, key: 'K', src: 'https://ads.example/banner', width: 300, height: 250 },
    native: { enabled: true, key: 'N', src: 'https://ads.example/native' },
    popunder: null,
    socialBar: null,
  };

  function run(dom: ReturnType<typeof fakeDom>, allow: boolean, extra: Partial<AdsterraClientConfig> = {}) {
    vi.stubGlobal('document', dom.document);
    const win: { dataLayer?: Array<Record<string, unknown>> } & Record<string, unknown> = { requestIdleCallback: (cb: () => void) => cb(), addEventListener() {} };
    vi.stubGlobal('window', win);
    vi.stubGlobal('getComputedStyle', () => ({ position: 'static' }));
    runAdsterra({ ...config, ...extra }, () => allow);
    return win;
  }

  const failures = (win: { dataLayer?: Array<Record<string, unknown>> }) => (win.dataLayer ?? []).filter((e) => e.event === 'adsterra_load_failed');

  const bannerLoads = (dom: ReturnType<typeof fakeDom>, parent: string) => dom.appended.filter((a) => a.parent === parent && a.src === 'https://ads.example/banner').length;

  it('loads a banner into every visible container, and collapses the hidden ones', () => {
    const dom = fakeDom({ visible: { side: true, below: false, end: true } });
    run(dom, true);
    expect(bannerLoads(dom, 'side')).toBe(1);
    expect(bannerLoads(dom, 'end')).toBe(1);
    expect(bannerLoads(dom, 'below')).toBe(0);
    expect(dom.slots.below!.hidden).toBe(true);
    expect(dom.slots.side!.hidden).toBe(false);
    expect(dom.slots.end!.hidden).toBe(false);
  });

  it('uses the phone container when the sidebar is not visible', () => {
    const dom = fakeDom({ visible: { side: false, below: true, end: true } });
    run(dom, true);
    expect(bannerLoads(dom, 'below')).toBe(1);
    expect(bannerLoads(dom, 'side')).toBe(0);
    expect(dom.slots.side!.hidden).toBe(true);
  });

  it('loads banners one after another, because the banner script reads one global', () => {
    const dom = fakeDom({ visible: { side: true, end: true }, autoLoad: false });
    run(dom, true);
    expect(bannerLoads(dom, 'side')).toBe(1);
    expect(bannerLoads(dom, 'end')).toBe(0); // waits for the first script to finish
    dom.pending.shift()!();
    expect(bannerLoads(dom, 'end')).toBe(1);
  });

  it('writes fresh banner options before each banner script', () => {
    const dom = fakeDom({ visible: { side: true, end: true } });
    run(dom, true);
    const order = dom.appended.filter((a) => a.parent !== 'native').map((a) => (a.text ? 'options' : 'script'));
    expect(order).toEqual(['options', 'script', 'options', 'script']);
    const text = dom.appended.find((a) => a.text)!.text!;
    expect(text).toContain('"key":"K"');
    expect(text).toContain('"width":300');
    expect(text).toContain('"height":250');
  });

  it('moves on to the next banner if one never finishes loading', () => {
    vi.useFakeTimers();
    const dom = fakeDom({ visible: { side: true, end: true }, autoLoad: false });
    run(dom, true);
    expect(bannerLoads(dom, 'end')).toBe(0);
    vi.advanceTimersByTime(3000);
    expect(bannerLoads(dom, 'end')).toBe(0); // a slow script is not overtaken
    vi.advanceTimersByTime(7000);
    expect(bannerLoads(dom, 'end')).toBe(1);
  });

  it('starts once the page is parsed, without waiting for the window load event', () => {
    const dom = fakeDom({ visible: { side: true } });
    const listeners: Record<string, () => void> = {};
    (dom.document as unknown as { readyState: string }).readyState = 'loading';
    (dom.document as unknown as { addEventListener: (e: string, cb: () => void) => void }).addEventListener = (e, cb) => (listeners[e] = cb);
    run(dom, true);
    expect(dom.appended).toEqual([]);
    expect(Object.keys(listeners)).toEqual(['DOMContentLoaded']);
    listeners.DOMContentLoaded!();
    expect(bannerLoads(dom, 'side')).toBe(1);
  });

  it('does not wait for a consent platform outside Europe', () => {
    const dom = fakeDom({ visible: { side: true } });
    vi.stubGlobal('document', dom.document);
    const tcf = vi.fn();
    vi.stubGlobal('window', { requestIdleCallback: (cb: () => void) => cb(), addEventListener() {}, __tcfapi: tcf });
    vi.stubGlobal('getComputedStyle', () => ({ position: 'static' }));
    runAdsterra(config, (input) => input.timeZone !== 'Europe/Paris');
    expect(tcf).not.toHaveBeenCalled();
    expect(bannerLoads(dom, 'side')).toBe(1);
  });

  describe('load failure events', () => {
    it('pushes adsterra_load_failed when a banner script fails, and still moves on to the next banner', () => {
      const dom = fakeDom({ visible: { side: true, end: true }, autoLoad: false });
      const win = run(dom, true);
      dom.errors.shift()!();
      expect(failures(win)).toEqual([
        { event: 'adsterra_load_failed', adsterra_format: 'banner', adsterra_slot: 'default', adsterra_reason: 'error', adsterra_host: 'ads.example', adsterra_ms: expect.any(Number) },
      ]);
      expect(bannerLoads(dom, 'end')).toBe(1);
    });

    it('reports a script that never answers as a timeout, once', () => {
      vi.useFakeTimers();
      const dom = fakeDom({ visible: { side: true }, autoLoad: false });
      const win = run(dom, true);
      expect(failures(win)).toEqual([]);
      vi.advanceTimersByTime(10000);
      vi.advanceTimersByTime(10000);
      expect(failures(win).map((e) => e.adsterra_reason)).toContain('timeout');
      expect(failures(win).filter((e) => e.adsterra_format === 'banner' && e.adsterra_reason === 'timeout')).toHaveLength(1);
    });

    it('reports a script that loaded but drew no ad as empty', () => {
      vi.useFakeTimers();
      const dom = fakeDom({ visible: { side: true }, filled: false });
      const win = run(dom, true);
      expect(failures(win)).toEqual([]);
      vi.advanceTimersByTime(6000);
      expect(failures(win).map((e) => `${e.adsterra_format}:${e.adsterra_reason}`).sort()).toEqual(['banner:empty', 'native:empty']);
    });

    it('sends nothing when the ads load and draw', () => {
      vi.useFakeTimers();
      const dom = fakeDom({ visible: { side: true, end: true } });
      const win = run(dom, true, { socialBar: 'https://ads.example/bar' });
      vi.advanceTimersByTime(30000);
      expect(failures(win)).toEqual([]);
    });

    it('reports one event per distinct failure, not one per slot', () => {
      const dom = fakeDom({ visible: { side: true, end: true } });
      const win = run(dom, true);
      dom.errors.forEach((fail) => fail());
      expect(failures(win).filter((e) => e.adsterra_format === 'banner')).toHaveLength(1);
    });

    it('covers the social bar and pop-under, which have no container to check', () => {
      const dom = fakeDom({ visible: { side: true } });
      const win = run(dom, true, { popunder: 'https://pop.example/p', socialBar: 'https://bar.example/b' });
      dom.errors.forEach((fail) => fail());
      const formats = failures(win).map((e) => `${e.adsterra_format}@${e.adsterra_host}`);
      expect(formats).toContain('social_bar@bar.example');
      expect(formats).toContain('popunder@pop.example');
    });
  });

  it('loads a banner of another size with its own key, and collapses sizes that are not configured', () => {
    const dom = fakeDom({ visible: { side: true, leader: true, mystery: true }, autoLoad: true });
    run(dom, true, { banners: { leader: { key: 'L', src: 'https://ads.example/leader', width: 728, height: 90 } } });
    expect(dom.appended).toContainEqual(expect.objectContaining({ parent: 'leader', src: 'https://ads.example/leader' }));
    const options = dom.appended.filter((a) => a.parent === 'leader' && a.text).map((a) => a.text!);
    expect(options[0]).toContain('"key":"L"');
    expect(options[0]).toContain('"width":728');
    expect(options[0]).toContain('"height":90');
    expect(bannerLoads(dom, 'leader')).toBe(0);
    expect(dom.slots.mystery!.hidden).toBe(true);
    expect(dom.slots.leader!.hidden).toBe(false);
  });

  it('loads the native banner into its container', () => {
    const dom = fakeDom({ visible: { side: true } });
    run(dom, true);
    expect(dom.appended).toContainEqual(expect.objectContaining({ parent: 'native', src: 'https://ads.example/native' }));
  });

  it('loads nothing and hides every slot when consent rules say no', () => {
    const dom = fakeDom({ visible: { side: true } });
    run(dom, false);
    expect(dom.appended).toEqual([]);
    expect(Object.values(dom.slots).every((s) => s.hidden)).toBe(true);
  });

  it('adds interruptive formats to the body only when configured', () => {
    const off = fakeDom({ visible: { side: true } });
    run(off, true);
    expect(off.appended.some((a) => a.parent === 'body')).toBe(false);
    const on = fakeDom({ visible: { side: true } });
    run(on, true, { popunder: 'https://ads.example/pop', socialBar: 'https://ads.example/bar' });
    expect(on.appended.filter((a) => a.parent === 'body').map((a) => a.src)).toEqual(['https://ads.example/pop', 'https://ads.example/bar']);
  });
});

describe('ADSTERRA config', () => {
  it('keeps the pop-under off; the social bar is on (guide pages only)', () => {
    expect(ADSTERRA.popunder.enabled).toBe(false);
    expect(ADSTERRA.socialBar.enabled).toBe(true);
  });

  it('uses https everywhere and matches each key to its script URL', () => {
    for (const url of [ADSTERRA.banner.src, ...Object.values(ADSTERRA.banners).map((b) => b.src), ADSTERRA.native.src, ADSTERRA.directLink.href, ADSTERRA.popunder.src, ADSTERRA.socialBar.src]) {
      expect(url.startsWith('https://')).toBe(true);
    }
    expect(ADSTERRA.banner.src.endsWith(ADSTERRA.banner.key)).toBe(true);
    expect(ADSTERRA.native.src.endsWith(ADSTERRA.native.key)).toBe(true);
    for (const b of Object.values(ADSTERRA.banners)) expect(b.src.endsWith(b.key)).toBe(true);
  });

  it('reserves the 300x250 banner size', () => {
    expect([ADSTERRA.banner.width, ADSTERRA.banner.height]).toEqual([300, 250]);
  });
});
