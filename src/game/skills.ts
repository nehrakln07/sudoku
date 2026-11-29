import { TECHNIQUE_ORDER, type TechniqueId } from '../engine/types';
import { getJSON, setJSON } from './storage';

export interface SkillRecord {
  /** The guided lesson has been completed. */
  lesson: boolean;
  /** Drill positions solved. */
  solved: number;
  /** Drill positions solved with no wrong answer and no hint. */
  clean: number;
}

export interface Skills {
  v: 1;
  techniques: Partial<Record<TechniqueId, SkillRecord>>;
}

export type SkillStatus = 'new' | 'learning' | 'known' | 'mastered';

export const KNOWN_CLEAN = 3;
export const MASTERED_CLEAN = 10;

const KEY = 'sh:skills';

export function loadSkills(): Skills {
  const saved = getJSON<Skills>(KEY);
  if (!saved || saved.v !== 1 || typeof saved.techniques !== 'object' || saved.techniques === null) return { v: 1, techniques: {} };
  return saved;
}

function update(id: TechniqueId, change: (record: SkillRecord) => void): Skills {
  const skills = loadSkills();
  const record = { lesson: false, solved: 0, clean: 0, ...skills.techniques[id] };
  change(record);
  skills.techniques[id] = record;
  setJSON(KEY, skills);
  return skills;
}

export function recordLessonDone(id: TechniqueId): Skills {
  return update(id, (r) => {
    r.lesson = true;
  });
}

export function recordDrill(id: TechniqueId, clean: boolean): Skills {
  return update(id, (r) => {
    r.solved++;
    if (clean) r.clean++;
  });
}

export function statusOf(record: SkillRecord | undefined): SkillStatus {
  if (!record) return 'new';
  if (record.clean >= MASTERED_CLEAN) return 'mastered';
  if (record.lesson || record.clean >= KNOWN_CLEAN) return 'known';
  return record.solved > 0 ? 'learning' : 'new';
}

export function knownTechniques(skills: Skills): TechniqueId[] {
  return TECHNIQUE_ORDER.filter((id) => {
    const s = statusOf(skills.techniques[id]);
    return s === 'known' || s === 'mastered';
  });
}

/** The first technique, in teaching order, that the player does not know yet. */
export function nextToLearn(skills: Skills): TechniqueId | null {
  return TECHNIQUE_ORDER.find((id) => {
    const s = statusOf(skills.techniques[id]);
    return s === 'new' || s === 'learning';
  }) ?? null;
}
