import { TECHNIQUE_ORDER, type TechniqueId } from '../engine/types';
import type { Messages } from '../i18n';

/** One-line summaries keyed by technique, passed to islands as plain props. */
export function techniqueSummaries(messages: Messages): Record<TechniqueId, string> {
  return Object.fromEntries(TECHNIQUE_ORDER.map((id) => [id, messages.techniques[id].summary])) as Record<TechniqueId, string>;
}
