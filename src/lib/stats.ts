/** Build-time access to the counted technique statistics (src/data/technique-stats.json). */
import stats from '../data/technique-stats.json';
import type { TechniqueStats } from '../data/statsTypes';
import { DIFFICULTIES, TECHNIQUE_ORDER, type Difficulty, type TechniqueId } from '../engine/types';
import { formatNumber } from '../i18n/intl';

export const technique_stats = stats as unknown as TechniqueStats;

export const totalPuzzles = technique_stats.generatedFrom.puzzles;
export const puzzlesAt = (level: Difficulty) => technique_stats.generatedFrom.perLevel[level];

export function percent(part: number, whole: number, locale: string): string {
  return new Intl.NumberFormat(`${locale}-u-nu-latn`, { style: 'percent', maximumFractionDigits: part > 0 && part / whole < 0.01 ? 1 : 0 }).format(whole === 0 ? 0 : part / whole);
}

export const usedTotal = (id: TechniqueId) => technique_stats.techniques[id].usedTotal;
export const usedAt = (id: TechniqueId, level: Difficulty) => technique_stats.techniques[id].byLevel[level].usedIn;
export const hardestTotal = (id: TechniqueId) => DIFFICULTIES.reduce((n, d) => n + technique_stats.techniques[id].byLevel[d].hardestIn, 0);

/** "4,355 (54%)" for the whole library. */
export function shareText(id: TechniqueId, locale: string): string {
  return `${formatNumber(usedTotal(id), locale)} / ${formatNumber(totalPuzzles, locale)} (${percent(usedTotal(id), totalPuzzles, locale)})`;
}

export { DIFFICULTIES, TECHNIQUE_ORDER };
