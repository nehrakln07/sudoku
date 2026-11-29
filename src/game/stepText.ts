import { COL_OF, ROW_OF } from '../engine/grid';
import type { Step } from '../engine/state';
import type { Messages } from '../i18n';
import { format } from '../i18n/format';

type SolverLabels = Messages['pages']['solver']['labels'];

/** One line describing a solver step, e.g. "Hidden single: row 3, column 8 is 3." */
export function describeStep(step: Step, labels: SolverLabels, techniques: Messages['game']['techniques']): string {
  const technique = techniques[step.technique];
  if (step.placements.length > 0) {
    const { cell, digit } = step.placements[0];
    return format(labels.stepPlace, { technique, row: ROW_OF[cell] + 1, col: COL_OF[cell] + 1, digit });
  }
  const digits = [...new Set(step.eliminations.map((e) => e.digit))].sort().join(', ');
  const cells = [...new Set(step.eliminations.map((e) => e.cell))]
    .map((c) => format(labels.cellsList, { row: ROW_OF[c] + 1, col: COL_OF[c] + 1 }))
    .join(', ');
  return format(labels.stepEliminate, { technique, digits, cells });
}
