import { useRef, useState } from 'preact/hooks';
import { COL_OF, ROW_OF, formatGrid, hasConflicts, parseGrid } from '../engine/grid';
import { solveHuman } from '../engine/human';
import { countSolutions, solve } from '../engine/solver';
import type { Messages } from '../i18n';
import { format } from '../i18n/format';
import { describeStep } from './stepText';

interface Props {
  labels: Messages['pages']['solver']['labels'];
  techniques: Messages['game']['techniques'];
  boardLabel: string;
  lang: string;
}

const EXAMPLE = '070090000004000000009000703080009000000302000632004080000000016800027004400010507';
const STEP_PREVIEW = 25;

interface Result {
  tone: 'ok' | 'error';
  message: string;
  solution: string | null;
  givens: string;
  steps: string[];
  searchNote: string | null;
}

export default function SolverTool({ labels, techniques, boardLabel, lang }: Props) {
  const [cells, setCells] = useState<string[]>(() => new Array(81).fill(''));
  const [result, setResult] = useState<Result | null>(null);
  const [showAll, setShowAll] = useState(false);
  const [importText, setImportText] = useState('');
  const [importError, setImportError] = useState('');
  const refs = useRef<Array<HTMLInputElement | null>>([]);

  const focusCell = (i: number) => refs.current[Math.max(0, Math.min(80, i))]?.focus();

  const setCell = (i: number, value: string) => {
    setCells((prev) => {
      const next = prev.slice();
      next[i] = value;
      return next;
    });
    setResult(null);
  };

  const onKeyDown = (i: number, e: KeyboardEvent) => {
    const row = ROW_OF[i];
    const col = COL_OF[i];
    if (e.key === 'ArrowLeft' && col > 0) focusCell(i - 1);
    else if (e.key === 'ArrowRight' && col < 8) focusCell(i + 1);
    else if (e.key === 'ArrowUp' && row > 0) focusCell(i - 9);
    else if (e.key === 'ArrowDown' && row < 8) focusCell(i + 9);
    else if (e.key === 'Backspace' || e.key === 'Delete') {
      e.preventDefault();
      setCell(i, '');
      if (e.key === 'Backspace' && !cells[i] && i > 0) focusCell(i - 1);
      return;
    } else if (e.key >= '1' && e.key <= '9' && e.key.length === 1 && !e.ctrlKey && !e.metaKey) {
      e.preventDefault();
      setCell(i, e.key);
      if (i < 80) focusCell(i + 1);
      return;
    } else return;
    e.preventDefault();
  };

  const onInput = (i: number, e: Event) => {
    // Mobile keyboards may bypass keydown: accept the last digit typed.
    const text = (e.target as HTMLInputElement).value.replace(/[^1-9]/g, '');
    const digit = text.slice(-1);
    setCell(i, digit);
    (e.target as HTMLInputElement).value = digit;
    if (digit && i < 80) focusCell(i + 1);
  };

  const run = (givens: string) => {
    const grid = parseGrid(givens);
    if (hasConflicts(grid)) {
      setResult({ tone: 'error', message: labels.invalid, solution: null, givens, steps: [], searchNote: null });
      return;
    }
    const count = countSolutions(grid, 2);
    if (count === 0) {
      setResult({ tone: 'error', message: labels.noSolution, solution: null, givens, steps: [], searchNote: null });
      return;
    }
    setShowAll(false);
    if (count > 1) {
      const first = solve(grid)!;
      setResult({ tone: 'error', message: labels.multiple, solution: formatGrid(first), givens, steps: [], searchNote: null });
      return;
    }
    const human = solveHuman(grid);
    const steps = human.steps.map((s) => describeStep(s, labels, techniques));
    const solution = human.solved ? formatGrid(human.state.cells) : formatGrid(solve(grid)!);
    let remaining = 0;
    if (!human.solved) for (let i = 0; i < 81; i++) if (human.state.cells[i] === 0) remaining++;
    setResult({
      tone: 'ok',
      message: labels.solved,
      solution,
      givens,
      steps,
      searchNote: human.solved ? null : format(labels.searchStep, { count: remaining }, lang),
    });
  };

  const onSolve = () => run(cells.map((c) => c || '0').join(''));

  const load = (text: string) => {
    setCells(text.split('').map((ch) => (ch === '0' ? '' : ch)));
    setResult(null);
  };

  const onImport = () => {
    const clean = importText.replace(/\s+/g, '');
    if (!/^[0-9.]{81}$/.test(clean)) {
      setImportError(labels.importError);
      return;
    }
    setImportError('');
    load(clean.replace(/\./g, '0'));
  };

  const visibleSteps = result ? (showAll ? result.steps : result.steps.slice(0, STEP_PREVIEW)) : [];

  const rows = [];
  for (let r = 0; r < 9; r++) {
    const row = [];
    for (let c = 0; c < 9; c++) {
      const i = r * 9 + c;
      const classes = ['cell', 'cell--input'];
      if (c % 3 === 2 && c < 8) classes.push('cell--edge-r');
      if (r % 3 === 2 && r < 8) classes.push('cell--edge-b');
      row.push(
        <input
          key={i}
          ref={(el) => {
            refs.current[i] = el;
          }}
          class={classes.join(' ')}
          type="text"
          inputMode="numeric"
          autoComplete="off"
          maxLength={2}
          value={cells[i]}
          aria-label={format(labels.cellLabel, { row: r + 1, col: c + 1 })}
          onKeyDown={(e) => onKeyDown(i, e)}
          onInput={(e) => onInput(i, e)}
          onFocus={(e) => (e.target as HTMLInputElement).select()}
        />,
      );
    }
    rows.push(
      <div class="board__row" key={r}>
        {row}
      </div>,
    );
  }

  return (
    <div class="tool-panel">
      <div class="board tool-board" role="group" aria-label={labels.gridLabel}>
        {rows}
      </div>

      <div class="tool-row">
        <button type="button" class="btn btn--primary" onClick={onSolve}>
          {labels.solve}
        </button>
        <button
          type="button"
          class="btn"
          onClick={() => {
            setCells(new Array(81).fill(''));
            setResult(null);
          }}
        >
          {labels.clear}
        </button>
        <button type="button" class="btn" onClick={() => load(EXAMPLE)}>
          {labels.example}
        </button>
      </div>

      <div class="field">
        <label for="import-text">{labels.importLabel}</label>
        <textarea id="import-text" value={importText} onInput={(e) => setImportText((e.target as HTMLTextAreaElement).value)} spellcheck={false} />
        <div class="tool-row">
          <button type="button" class="btn" onClick={onImport}>
            {labels.importButton}
          </button>
        </div>
        {importError && (
          <p class="message message--error" role="alert">
            {importError}
          </p>
        )}
      </div>

      <div role="status" aria-live="polite">
        {result && <p class={`message${result.tone === 'error' ? ' message--error' : ''}`}>{result.message}</p>}
      </div>

      {result?.solution && (
        <section aria-labelledby="solution-heading">
          <h2 id="solution-heading">{labels.solutionHeading}</h2>
          <div class="board tool-board" role="img" aria-label={`${boardLabel}: ${labels.solutionHeading}`}>
            {Array.from({ length: 9 }, (_, r) => (
              <div class="board__row" key={r}>
                {Array.from({ length: 9 }, (_, c) => {
                  const i = r * 9 + c;
                  const classes = ['cell'];
                  if (c % 3 === 2 && c < 8) classes.push('cell--edge-r');
                  if (r % 3 === 2 && r < 8) classes.push('cell--edge-b');
                  classes.push(result.givens[i] !== '0' ? 'cell--given' : 'cell--found');
                  return (
                    <span class={classes.join(' ')} key={i} style="cursor:default" aria-hidden="true">
                      <span class="cell__value">{result.solution![i]}</span>
                    </span>
                  );
                })}
              </div>
            ))}
          </div>
        </section>
      )}

      {result && result.steps.length > 0 && (
        <section aria-labelledby="steps-heading">
          <h2 id="steps-heading">
            {labels.stepsHeading} <span class="muted">({format(labels.stepCount, { count: result.steps.length }, lang)})</span>
          </h2>
          <ol class="steps-list">
            {visibleSteps.map((text, i) => (
              <li key={i}>{text}</li>
            ))}
          </ol>
          {result.steps.length > STEP_PREVIEW && (
            <button type="button" class="btn" onClick={() => setShowAll((v) => !v)}>
              {showAll ? labels.showFewer : labels.showAll}
            </button>
          )}
          {result.searchNote && <p class="message">{result.searchNote}</p>}
        </section>
      )}
    </div>
  );
}
