import type { Difficulty, TechniqueId } from '../engine/types';

/** Localized addresses the islands link to, built on the server from each language's slugs. */
export interface SiteLinks {
  /** Index pages. */
  strategy: string;
  learn: string;
  practice: string;
  /** One page per technique. */
  strategyTech: Record<TechniqueId, string>;
  learnTech: Record<TechniqueId, string>;
  practiceTech: Record<TechniqueId, string>;
  /** The four level pages. */
  levels: Record<Difficulty, string>;
}
