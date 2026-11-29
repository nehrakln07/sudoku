import { useState } from 'preact/hooks';
import { CHUNK_COUNT, DIFFICULTIES, type Difficulty, type Puzzle } from '../engine/types';
import type { Messages } from '../i18n';
import { format } from '../i18n/format';
import { loadChunk } from './puzzles';

interface Props {
  labels: Messages['pages']['printable']['labels'];
  difficulties: Messages['game']['difficulties'];
  siteName: string;
}

const COUNTS = [1, 2, 4, 6, 8, 10, 12];

function Grid({ digits, label }: { digits: string; label: string }) {
  return (
    <div class="dgm" role="img" aria-label={label}>
      {Array.from({ length: 81 }, (_, i) => {
        const r = Math.floor(i / 9);
        const c = i % 9;
        const classes = ['dgm__c'];
        if (c % 3 === 2 && c < 8) classes.push('dgm__c--er');
        if (r % 3 === 2 && r < 8) classes.push('dgm__c--eb');
        const d = digits[i];
        return (
          <span class={classes.join(' ')} key={i} aria-hidden="true">
            {d !== '0' && <b class="dgm__v">{d}</b>}
          </span>
        );
      })}
    </div>
  );
}

export default function PrintableTool({ labels, difficulties, siteName }: Props) {
  const [difficulty, setDifficulty] = useState<Difficulty>('medium');
  const [count, setCount] = useState(4);
  const [withSolutions, setWithSolutions] = useState(true);
  const [sheet, setSheet] = useState<{ puzzles: Puzzle[]; difficulty: Difficulty; solutions: boolean } | null>(null);
  const [status, setStatus] = useState<'idle' | 'loading' | 'error'>('idle');

  const create = async () => {
    setStatus('loading');
    try {
      const chunk = await loadChunk(difficulty, Math.floor(Math.random() * CHUNK_COUNT));
      const pool = chunk.slice();
      for (let i = pool.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [pool[i], pool[j]] = [pool[j], pool[i]];
      }
      setSheet({ puzzles: pool.slice(0, count), difficulty, solutions: withSolutions });
      setStatus('idle');
    } catch {
      setStatus('error');
    }
  };

  const heading = sheet ? format(labels.sheetHeading, { site: siteName, difficulty: difficulties[sheet.difficulty] }) : '';

  return (
    <div>
      <div class="tool-panel no-print">
        <div class="tool-row">
          <div class="field">
            <label for="print-level">{labels.difficulty}</label>
            <select id="print-level" value={difficulty} onChange={(e) => setDifficulty((e.target as HTMLSelectElement).value as Difficulty)}>
              {DIFFICULTIES.map((d) => (
                <option value={d} key={d}>
                  {difficulties[d]}
                </option>
              ))}
            </select>
          </div>
          <div class="field">
            <label for="print-count">{labels.count}</label>
            <select id="print-count" value={count} onChange={(e) => setCount(Number((e.target as HTMLSelectElement).value))}>
              {COUNTS.map((n) => (
                <option value={n} key={n}>
                  {n}
                </option>
              ))}
            </select>
          </div>
        </div>
        <label class="check">
          <input type="checkbox" checked={withSolutions} onChange={(e) => setWithSolutions((e.target as HTMLInputElement).checked)} />
          <span>{labels.solutions}</span>
        </label>
        <div class="tool-row">
          <button type="button" class="btn btn--primary" onClick={create} disabled={status === 'loading'}>
            {labels.generate}
          </button>
          <button type="button" class="btn" onClick={() => window.print()} disabled={!sheet}>
            {labels.print}
          </button>
        </div>
        <div role="status" aria-live="polite">
          {status === 'loading' && <p class="message">{labels.loading}</p>}
          {status === 'error' && <p class="message message--error">{labels.error}</p>}
        </div>
      </div>

      {sheet && (
        <div class="print-sheet">
          <h2>{heading}</h2>
          <div class="print-grids">
            {sheet.puzzles.map((p, i) => (
              <figure key={p.id}>
                <Grid digits={p.givens} label={format(labels.gridLabel, { number: i + 1 })} />
                <figcaption>{format(labels.puzzleTitle, { number: i + 1 })}</figcaption>
              </figure>
            ))}
          </div>
          {sheet.solutions && (
            <div class="print-break">
              <h2>{labels.solutionsTitle}</h2>
              <div class="print-grids">
                {sheet.puzzles.map((p, i) => (
                  <figure key={p.id}>
                    <Grid digits={p.solution} label={`${labels.solutionsTitle}: ${format(labels.puzzleTitle, { number: i + 1 })}`} />
                    <figcaption>{format(labels.puzzleTitle, { number: i + 1 })}</figcaption>
                  </figure>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
