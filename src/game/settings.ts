import { getJSON, setJSON } from './storage';

export interface Settings {
  showMistakes: boolean;
  autoNotes: boolean;
  largePrint: boolean;
  colorBlind: boolean;
  leftHanded: boolean;
  reduceMotion: boolean;
}

export const DEFAULT_SETTINGS: Settings = {
  showMistakes: true,
  autoNotes: false,
  largePrint: false,
  colorBlind: false,
  leftHanded: false,
  reduceMotion: false,
};

const KEY = 'sh:settings';

export function loadSettings(): Settings {
  const saved = getJSON<Partial<Settings>>(KEY) ?? {};
  const out = { ...DEFAULT_SETTINGS };
  for (const key of Object.keys(DEFAULT_SETTINGS) as Array<keyof Settings>) {
    if (typeof saved[key] === 'boolean') out[key] = saved[key] as boolean;
  }
  return out;
}

export function saveSettings(settings: Settings): void {
  setJSON(KEY, settings);
}

/** Mirrors the accessibility options onto <html> so plain CSS can react to them. */
export function applySettings(settings: Settings, root: HTMLElement = document.documentElement): void {
  const flag = (name: string, on: boolean) => (on ? root.setAttribute(name, '') : root.removeAttribute(name));
  flag('data-large', settings.largePrint);
  flag('data-colorblind', settings.colorBlind);
  flag('data-left', settings.leftHanded);
  flag('data-reduce-motion', settings.reduceMotion);
}
