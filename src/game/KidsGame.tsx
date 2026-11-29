import { useEffect, useRef, useState } from 'preact/hooks';
import { SMALL_SPECS, candidates, conflictKind } from '../engine/small';
import type { Messages } from '../i18n';
import { format } from '../i18n/format';

interface Props {
  labels: Messages['features']['kids'];
  /** First 4x4 puzzle, embedded in the page so the board is there before any download. */
  initial: { g: string; s: string };
}

type Size = 4 | 6;
interface Puzzle {
  g: string;
  s: string;
}

const cache = new Map<Size, Promise<Puzzle[]>>();
function load(size: Size): Promise<Puzzle[]> {
  let p = cache.get(size);
  if (!p) {
    p = fetch(`/kids/${size}x${size}.json`).then((r) => {
      if (!r.ok) throw new Error('bad response');
      return r.json() as Promise<Puzzle[]>;
    });
    cache.set(size, p);
  }
  return p;
}

/** Kids' mode: 4x4 and 6x6 boards, big buttons, friendly feedback, no timer and no score. */
export default function KidsGame({ labels, initial }: Props) {
  const [size, setSize] = useState<Size>(4);
  const [puzzle, setPuzzle] = useState<Puzzle>(initial);
  const [cells, setCells] = useState<number[]>(() => Array.from(initial.g, Number));
  const [selected, setSelected] = useState(-1);
  const [message, setMessage] = useState('');
  const [tone, setTone] = useState<'info' | 'good' | 'bad'>('info');
  const last = useRef<number>(0);
  const spec = SMALL_SPECS[size];
  const solved = cells.every((d, i) => d === Number(puzzle.s[i]));

  const begin = (next: Puzzle, nextSize: Size) => {
    setSize(nextSize);
    setPuzzle(next);
    setCells(Array.from(next.g, Number));
    setSelected(-1);
    setMessage('');
    setTone('info');
  };

  const choose = async (nextSize: Size, avoidFirst = false) => {
    try {
      const list = await load(nextSize);
      let index = Math.floor(Math.random() * list.length);
      if (avoidFirst && index === last.current) index = (index + 1) % list.length;
      last.current = index;
      begin(list[index], nextSize);
    } catch {
      setMessage(labels.wrong);
    }
  };

  useEffect(() => {
    load(4).catch(() => undefined);
  }, []);

  const enter = (digit: number) => {
    if (solved) return;
    if (selected < 0) {
      setMessage(labels.pickSquare);
      setTone('info');
      return;
    }
    if (Number(puzzle.g[selected]) !== 0 || cells[selected] !== 0) return;
    const conflict = conflictKind(spec, cells, selected, digit);
    if (conflict) {
      setMessage(format(conflict === 'row' ? labels.inRow : conflict === 'col' ? labels.inCol : labels.inBox, { digit }));
      setTone('bad');
    } else if (digit !== Number(puzzle.s[selected])) {
      setMessage(labels.wrong);
      setTone('bad');
    } else {
      const next = cells.slice();
      next[selected] = digit;
      setCells(next);
      const done = next.every((d, i) => d === Number(puzzle.s[i]));
      setMessage(done ? labels.solved : labels.nice);
      setTone('good');
    }
  };

  const help = () => {
    let best = -1;
    let options: number[] = [];
    cells.forEach((d, i) => {
      if (d) return;
      const c = candidates(spec, cells, i);
      if (best === -1 || c.length < options.length) {
        best = i;
        options = c;
      }
    });
    if (best === -1) {
      setMessage(labels.helpNone);
      return;
    }
    setSelected(best);
    setMessage(format(labels.helpText, { digits: options.join(', ') }));
    setTone('info');
  };

  const move = (dr: number, dc: number) => {
    const from = selected < 0 ? 0 : selected;
    const row = Math.min(size - 1, Math.max(0, Math.floor(from / size) + dr));
    const col = Math.min(size - 1, Math.max(0, (from % size) + dc));
    setSelected(row * size + col);
  };

  const state = useRef({ enter, move });
  state.current = { enter, move };
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey || (e.target as HTMLElement)?.closest('input, textarea, select')) return;
      const n = Number(e.key);
      if (e.key.length === 1 && n >= 1 && n <= size) {
        e.preventDefault();
        state.current.enter(n);
      } else if (e.key.startsWith('Arrow')) {
        e.preventDefault();
        state.current.move(e.key === 'ArrowUp' ? -1 : e.key === 'ArrowDown' ? 1 : 0, e.key === 'ArrowLeft' ? -1 : e.key === 'ArrowRight' ? 1 : 0);
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [size]);

  return (
    <div class="kids">
      <div class="kids__sizes" role="group" aria-label={labels.sizeLabel}>
        {([4, 6] as const).map((s) => (
          <button key={s} type="button" class="btn" aria-pressed={size === s} onClick={() => choose(s)}>
            {s === 4 ? labels.size4 : labels.size6}
          </button>
        ))}
      </div>

      <div class="board kids__board" role="grid" aria-label={format(labels.boardLabel, { size })} data-size={size}>
        {Array.from({ length: size }, (_, r) => (
          <div role="row" class="board__row kids__row" style={`grid-template-columns: repeat(${size}, 1fr)`} key={r}>
            {Array.from({ length: size }, (_, c) => {
              const i = r * size + c;
              const given = Number(puzzle.g[i]) !== 0;
              const value = cells[i];
              const classes = ['cell', 'kids__cell'];
              if (given) classes.push('cell--given');
              if ((c + 1) % spec.boxCols === 0 && c < size - 1) classes.push('cell--edge-r');
              if ((r + 1) % spec.boxRows === 0 && r < size - 1) classes.push('cell--edge-b');
              if (i === selected) classes.push('cell--selected');
              if (value) classes.push(`kid-${value}`);
              const vars = { row: r + 1, col: c + 1, digit: value };
              return (
                <button
                  key={i}
                  type="button"
                  role="gridcell"
                  class={classes.join(' ')}
                  aria-selected={i === selected}
                  aria-label={format(given ? labels.cellGiven : value ? labels.cellFilled : labels.cellEmpty, vars)}
                  onClick={() => setSelected(i)}
                >
                  {value ? <span class="kids__digit">{value}</span> : null}
                </button>
              );
            })}
          </div>
        ))}
      </div>

      <p class={`kids__message kids__message--${tone}`} role="status" aria-live="polite">
        {message || labels.start}
      </p>

      <div class="kids__pad" role="group" aria-label={labels.padLabel} style={`grid-template-columns: repeat(${size}, 1fr)`}>
        {Array.from({ length: size }, (_, k) => (
          <button key={k} type="button" class={`kids__key kid-${k + 1}`} aria-label={format(labels.padDigit, { digit: k + 1 })} onClick={() => enter(k + 1)} disabled={solved}>
            {k + 1}
          </button>
        ))}
      </div>

      <div class="tool-row">
        <button type="button" class="btn" onClick={help} disabled={solved}>
          {labels.help}
        </button>
        <button type="button" class={`btn ${solved ? 'btn--primary' : ''}`} onClick={() => choose(size, true)}>
          {labels.newPuzzle}
        </button>
      </div>
    </div>
  );
}
