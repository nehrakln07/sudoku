import { useState } from 'preact/hooks';
import { DIFFICULTIES } from '../engine/types';
import type { Messages } from '../i18n';
import { copyText } from './share';

interface Props {
  labels: Messages['features']['widget'];
  difficulties: Messages['game']['difficulties'];
  /** Absolute site URL without a trailing slash. */
  siteUrl: string;
  /** Live languages with their embed paths, e.g. { code: "ja", name: "日本語", path: "/ja/embed/" }. */
  languages: Array<{ code: string; name: string; path: string }>;
  defaultLang: string;
}

const SIZES = { small: [340, 640], medium: [420, 720], large: [520, 800] } as const;

/** Generates a copy-and-paste iframe snippet with a live preview. */
export default function WidgetBuilder({ labels, difficulties, siteUrl, languages, defaultLang }: Props) {
  const [size, setSize] = useState<keyof typeof SIZES>('medium');
  const [theme, setTheme] = useState<'auto' | 'light' | 'dark'>('auto');
  const [difficulty, setDifficulty] = useState<'daily' | (typeof DIFFICULTIES)[number]>('daily');
  const [lang, setLang] = useState<string>(defaultLang);
  const [status, setStatus] = useState('');

  const query = new URLSearchParams();
  if (theme !== 'auto') query.set('theme', theme);
  if (difficulty !== 'daily') query.set('difficulty', difficulty);
  const qs = query.toString() ? `?${query}` : '';
  const [width, height] = SIZES[size];
  const embedPath = (languages.find((l) => l.code === lang) ?? languages[0]).path;
  const src = `${siteUrl}${embedPath}${qs}`;
  const code = `<iframe src="${src}" width="${width}" height="${height}" title="${labels.iframeTitle}" loading="lazy" style="border:0;max-width:100%"></iframe>`;

  const select = <T extends string>(id: string, label: string, value: T, options: Array<[T, string]>, set: (v: T) => void) => (
    <div class="field">
      <label for={id}>{label}</label>
      <select id={id} value={value} onChange={(e) => set((e.target as HTMLSelectElement).value as T)}>
        {options.map(([v, text]) => (
          <option value={v} key={v}>
            {text}
          </option>
        ))}
      </select>
    </div>
  );

  return (
    <div class="tool-panel">
      <div class="tool-row">
        {select('w-size', labels.size, size, Object.entries(labels.sizes) as Array<[keyof typeof SIZES, string]>, setSize)}
        {select('w-theme', labels.theme, theme, Object.entries(labels.themes) as Array<['auto' | 'light' | 'dark', string]>, setTheme)}
        {select(
          'w-diff',
          labels.difficulty,
          difficulty,
          [['daily', labels.daily], ...DIFFICULTIES.map((d) => [d, difficulties[d]] as [typeof d, string])],
          setDifficulty,
        )}
        {select('w-lang', labels.language, lang, languages.map((l) => [l.code, l.name] as [string, string]), setLang)}
      </div>

      <div class="field">
        <label for="w-code">{labels.code}</label>
        <textarea id="w-code" readOnly value={code} rows={4} onFocus={(e) => (e.target as HTMLTextAreaElement).select()} />
      </div>
      <div class="tool-row">
        <button
          type="button"
          class="btn btn--primary"
          onClick={async () => setStatus((await copyText(code)) ? labels.copied : labels.copyFailed)}
        >
          {labels.copy}
        </button>
        <span role="status" aria-live="polite">{status}</span>
      </div>

      <h2>{labels.preview}</h2>
      <iframe
        class="widget-preview"
        title={labels.iframeTitle}
        src={`${embedPath}${qs}`}
        width={width}
        height={height}
        style={`border:0;max-width:100%;width:${width}px;height:${height}px`}
      />
    </div>
  );
}
