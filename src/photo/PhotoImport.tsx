import { useRef, useState } from 'preact/hooks';
import type { Messages } from '../i18n';
import { format } from '../i18n/format';
import { buildTemplates } from './templates';
import { NoGridError, readGrid, toGray, type CellReading, type Glyph, type Gray } from './vision';

interface Props {
  labels: Messages['features']['photo'];
  /** Called with 81 characters (0 for blank) once the player confirms. */
  onUse: (givens: string) => void;
  lang: string;
}

let templateCache: Glyph[] | null = null;

async function loadPixels(file: File): Promise<{ data: Uint8ClampedArray; w: number; h: number }> {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, 1600 / Math.max(bitmap.width, bitmap.height));
  const w = Math.round(bitmap.width * scale);
  const h = Math.round(bitmap.height * scale);
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d', { willReadFrequently: true })!;
  ctx.drawImage(bitmap, 0, 0, w, h);
  bitmap.close?.();
  return { data: ctx.getImageData(0, 0, w, h).data, w, h };
}

function drawWarped(canvas: HTMLCanvasElement, gray: Gray) {
  canvas.width = gray.w;
  canvas.height = gray.h;
  const ctx = canvas.getContext('2d')!;
  const image = ctx.createImageData(gray.w, gray.h);
  for (let i = 0; i < gray.data.length; i++) {
    image.data[i * 4] = image.data[i * 4 + 1] = image.data[i * 4 + 2] = gray.data[i];
    image.data[i * 4 + 3] = 255;
  }
  ctx.putImageData(image, 0, 0);
}

/** Loaded on demand from the play page, so no other page pays for it. */
export default function PhotoImport({ labels, onUse, lang }: Props) {
  const [status, setStatus] = useState<'idle' | 'reading' | 'review' | 'error'>('idle');
  const [error, setError] = useState('');
  const [values, setValues] = useState<string[]>([]);
  const [flags, setFlags] = useState<boolean[]>([]);
  const preview = useRef<HTMLCanvasElement>(null);
  const inputs = useRef<Array<HTMLInputElement | null>>([]);

  const onFile = async (file: File | undefined) => {
    if (!file) return;
    setStatus('reading');
    setError('');
    try {
      // Let the "reading" message paint before the heavy work starts.
      await new Promise((resolve) => setTimeout(resolve, 30));
      const { data, w, h } = await loadPixels(file);
      templateCache ??= buildTemplates();
      const reading = readGrid(toGray(data, w, h), templateCache);
      setValues(reading.cells.map((c: CellReading) => (c.digit ? String(c.digit) : '')));
      setFlags(reading.cells.map((c: CellReading) => c.needsCheck));
      setStatus('review');
      setTimeout(() => preview.current && drawWarped(preview.current, reading.warped), 0);
    } catch (e) {
      setError(e instanceof NoGridError ? labels.noGrid : labels.failed);
      setStatus('error');
    }
  };

  const setCell = (i: number, value: string) => {
    setValues((v) => v.map((x, k) => (k === i ? value : x)));
    setFlags((f) => f.map((x, k) => (k === i ? false : x)));
  };

  const focus = (i: number) => inputs.current[Math.max(0, Math.min(80, i))]?.focus();
  const needCheck = flags.filter(Boolean).length;

  return (
    <div class="tool-panel">
      <p>{labels.help}</p>
      {status !== 'review' && (
        <label class="btn btn--primary photo-pick">
          {labels.choose}
          <input type="file" accept="image/*" capture="environment" class="visually-hidden" onChange={(e) => onFile((e.target as HTMLInputElement).files?.[0])} />
        </label>
      )}
      <div role="status" aria-live="polite">
        {status === 'reading' && <p class="message">{labels.reading}</p>}
        {status === 'error' && <p class="message message--error">{error}</p>}
      </div>

      {status === 'review' && (
        <section aria-labelledby="photo-review">
          <h3 id="photo-review">{labels.reviewHeading}</h3>
          <p>{labels.reviewHelp}</p>
          <p class="message" role="status">
            {needCheck > 0 ? format(labels.needCheck, { count: needCheck }, lang) : labels.allClear}
          </p>
          <div class="board tool-board">
            {Array.from({ length: 9 }, (_, r) => (
              <div class="board__row" key={r}>
                {Array.from({ length: 9 }, (_, c) => {
                  const i = r * 9 + c;
                  const classes = ['cell', 'cell--input'];
                  if (c % 3 === 2 && c < 8) classes.push('cell--edge-r');
                  if (r % 3 === 2 && r < 8) classes.push('cell--edge-b');
                  if (flags[i]) classes.push('cell--check');
                  return (
                    <input
                      key={i}
                      ref={(el) => {
                        inputs.current[i] = el;
                      }}
                      class={classes.join(' ')}
                      type="text"
                      inputMode="numeric"
                      autoComplete="off"
                      maxLength={2}
                      value={values[i]}
                      aria-label={`${format(labels.cellLabel, { row: r + 1, col: c + 1 })}${flags[i] ? `, ${labels.checkCell}` : ''}`}
                      onFocus={(e) => (e.target as HTMLInputElement).select()}
                      onKeyDown={(e) => {
                        if (e.key === 'ArrowLeft' && c > 0) focus(i - 1);
                        else if (e.key === 'ArrowRight' && c < 8) focus(i + 1);
                        else if (e.key === 'ArrowUp' && r > 0) focus(i - 9);
                        else if (e.key === 'ArrowDown' && r < 8) focus(i + 9);
                        else return;
                        e.preventDefault();
                      }}
                      onInput={(e) => {
                        const digit = (e.target as HTMLInputElement).value.replace(/[^1-9]/g, '').slice(-1);
                        (e.target as HTMLInputElement).value = digit;
                        setCell(i, digit);
                        if (digit && i < 80) focus(i + 1);
                      }}
                    />
                  );
                })}
              </div>
            ))}
          </div>
          <details>
            <summary>{labels.preview}</summary>
            <canvas ref={preview} class="photo-preview" role="img" aria-label={labels.preview} />
          </details>
          <div class="tool-row">
            <button type="button" class="btn btn--primary" onClick={() => onUse(values.map((v) => v || '0').join(''))}>
              {labels.use}
            </button>
            <button type="button" class="btn" onClick={() => setStatus('idle')}>
              {labels.retry}
            </button>
          </div>
        </section>
      )}
    </div>
  );
}
