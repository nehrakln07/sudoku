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
function fakeDom(options: { visible: Record<string, boolean>; hasNative?: boolean }) {
  const appended: Array<{ parent: string; src?: string; text?: string }> = [];
  const mk = (name: string, visible = true) => ({
    name,
    hidden: false,
    offsetParent: visible ? {} : null,
    dataset: {} as Record<string, string>,
    closest: () => slots[name]!,
    appendChild(child: { src?: string; text?: string }) {
      appended.push({ parent: name, src: child.src, text: child.text });
    },
  });
  const slots: Record<string, { hidden: boolean }> = {};
  const boxes = {
    side: mk('side', options.visible.side ?? false),
    below: mk('below', options.visible.below ?? false),
    native: mk('native'),
  };
  for (const name of Object.keys(boxes)) slots[name] = { hidden: false };
  const body = { appendChild: (child: { src?: string }) => appended.push({ parent: 'body', src: child.src }) };
  const document = {
    readyState: 'complete',
    body,
    createElement: () => ({ setAttribute() {}, set text(v: string) { (this as { _t?: string })._t = v; }, get text() { return (this as { _t?: string })._t ?? ''; } }),
    querySelectorAll: (selector: string) => {
      if (selector === '[data-adx="banner"]') return [boxes.side, boxes.below];
      if (selector === '.adx-slot') return Object.values(slots);
      return [];
    },
    querySelector: (selector: string) => (selector === '[data-adx="native"]' && options.hasNative !== false ? boxes.native : null),
  };
  return { document, appended, slots };
}

describe('runAdsterra', () => {
  afterEach(() => vi.unstubAllGlobals());

  const config: AdsterraClientConfig = {
    banner: { enabled: true, key: 'K', src: 'https://ads.example/banner', width: 300, height: 250 },
    native: { enabled: true, key: 'N', src: 'https://ads.example/native' },
    popunder: null,
    socialBar: null,
  };

  function run(dom: ReturnType<typeof fakeDom>, allow: boolean, extra: Partial<AdsterraClientConfig> = {}) {
    vi.stubGlobal('document', dom.document);
    vi.stubGlobal('window', { requestIdleCallback: (cb: () => void) => cb(), addEventListener() {} });
    vi.stubGlobal('getComputedStyle', () => ({ position: 'static' }));
    runAdsterra({ ...config, ...extra }, () => allow);
  }

  it('loads the banner into the visible container only, and hides the other', () => {
    const dom = fakeDom({ visible: { side: true, below: false } });
    run(dom, true);
    const banner = dom.appended.filter((a) => a.parent === 'side');
    expect(banner.map((a) => a.text ?? a.src).some((v) => v?.includes('atOptions = '))).toBe(true);
    expect(banner.some((a) => a.src === 'https://ads.example/banner')).toBe(true);
    expect(dom.appended.some((a) => a.parent === 'below')).toBe(false);
    expect(dom.slots.below!.hidden).toBe(true);
    expect(dom.slots.side!.hidden).toBe(false);
  });

  it('uses the mobile container when the sidebar is not visible', () => {
    const dom = fakeDom({ visible: { side: false, below: true } });
    run(dom, true);
    expect(dom.appended.some((a) => a.parent === 'below' && a.src === 'https://ads.example/banner')).toBe(true);
  });

  it('loads the native banner into its container', () => {
    const dom = fakeDom({ visible: { side: true } });
    run(dom, true);
    expect(dom.appended).toContainEqual(expect.objectContaining({ parent: 'native', src: 'https://ads.example/native' }));
  });

  it('writes the banner options with the configured key and size', () => {
    const dom = fakeDom({ visible: { side: true } });
    run(dom, true);
    const text = dom.appended.find((a) => a.text?.includes('atOptions'))!.text!;
    expect(text).toContain('"key":"K"');
    expect(text).toContain('"width":300');
    expect(text).toContain('"height":250');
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
  it('keeps the interruptive formats off by default', () => {
    expect(ADSTERRA.popunder.enabled).toBe(false);
    expect(ADSTERRA.socialBar.enabled).toBe(false);
  });

  it('uses https everywhere and matches each key to its script URL', () => {
    for (const url of [ADSTERRA.banner.src, ADSTERRA.native.src, ADSTERRA.directLink.href, ADSTERRA.popunder.src, ADSTERRA.socialBar.src]) {
      expect(url.startsWith('https://')).toBe(true);
    }
    expect(ADSTERRA.banner.src.endsWith(ADSTERRA.banner.key)).toBe(true);
    expect(ADSTERRA.native.src.endsWith(ADSTERRA.native.key)).toBe(true);
  });

  it('reserves the 300x250 banner size', () => {
    expect([ADSTERRA.banner.width, ADSTERRA.banner.height]).toEqual([300, 250]);
  });
});
