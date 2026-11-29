/**
 * Worked examples for the strategy guides. The board, the pattern and the numbers come from
 * src/data/technique-stats.json (a real position from our puzzle library); the sentences come
 * from the language's own hint templates, so every cell is named exactly (R4C7 style).
 */
import type { Diagram } from '../data/diagrams';
import stats from '../data/technique-stats.json';
import type { TechniqueStats } from '../data/statsTypes';
import { stepFacts } from '../engine/explain';
import { candidateDigits, type Step } from '../engine/state';
import type { TechniqueId } from '../engine/types';
import { cellList, cellName, explainFacts, listFormat } from '../game/hintText';
import { getGuides, getMessages } from '../i18n';
import { format } from '../i18n/format';

export interface RenderedExample {
  diagram: Diagram;
  label: string;
  caption: string;
  intro: string;
  explanation: string;
  cellsLead: string;
  cells: string[];
  result: string;
}

const data = stats as unknown as TechniqueStats;

export function workedExample(locale: string, id: TechniqueId): RenderedExample {
  const messages = getMessages(locale);
  const labels = getGuides(locale)!.labels.example;
  const hint = messages.features.hint;
  const ex = data.examples[id];
  const step: Step = { technique: id, ...ex.step };
  const facts = stepFacts(step);
  const digitsFor = (mask: number) => listFormat(locale, candidateDigits(mask));

  const patternCells = new Set(step.cells);
  const placed = new Set(step.placements.map((p) => p.cell));
  const struck = new Map<number, number[]>();
  for (const e of step.eliminations) struck.set(e.cell, [...(struck.get(e.cell) ?? []), e.digit]);

  const diagram: Diagram = {};
  for (let i = 0; i < 81; i++) {
    const v = Number(ex.board[i]);
    if (v > 0) diagram[i] = { v };
  }
  const involved = [...new Set([...step.cells, ...struck.keys(), ...placed])].sort((a, b) => a - b);
  for (const c of involved) {
    const mask = ex.cand[c] ?? 0;
    diagram[c] = {
      n: candidateDigits(mask),
      ...(struck.has(c) ? { s: struck.get(c)! } : {}),
      t: placed.has(c) ? 't' : patternCells.has(c) ? 'a' : 'x',
    };
  }

  const filled = [...ex.board].filter((ch) => ch !== '0').length;
  const result =
    step.placements.length > 0
      ? format(labels.resultPlace, { cell: cellName(hint, step.placements[0].cell), digit: step.placements[0].digit })
      : format(labels.resultEliminate, {
          list: listFormat(
            locale,
            [...struck].sort((a, b) => a[0] - b[0]).map(([cell, digits]) => format(labels.eliminated, { cell: cellName(hint, cell), digits: listFormat(locale, [...digits].sort()) })),
          ),
        });

  return {
    diagram,
    label: format(labels.diagramLabel, { puzzle: ex.puzzleId }),
    caption: labels.caption,
    intro: format(labels.intro, { puzzle: ex.puzzleId, filled, empty: 81 - filled }),
    explanation: explainFacts(facts, hint, messages.features.explain, locale),
    cellsLead: labels.cellsLead,
    cells: involved.map((c) => format(labels.cellCandidates, { cell: cellName(hint, c), digits: digitsFor(ex.cand[c] ?? 0) })),
    result,
  };
}

export { cellList };
