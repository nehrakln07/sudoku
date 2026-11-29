import { useEffect, useState } from 'preact/hooks';
import { TECHNIQUE_ORDER, type TechniqueId } from '../engine/types';
import type { Messages } from '../i18n';
import { format } from '../i18n/format';
import { formatList } from '../i18n/intl';
import type { SiteLinks } from './links';
import { knownTechniques, loadSkills, nextToLearn, statusOf, type Skills } from './skills';

interface Props {
  labels: Messages['features'];
  techniqueNames: Messages['game']['techniques'];
  summaries: Record<TechniqueId, string>;
  links: SiteLinks;
  lang: string;
}

/** Per-technique progress from localStorage: what you know and what to learn next. */
export default function SkillsOverview({ labels, techniqueNames, summaries, links, lang }: Props) {
  const [skills, setSkills] = useState<Skills>({ v: 1, techniques: {} });
  useEffect(() => setSkills(loadSkills()), []);
  const t = labels.skills;

  const known = knownTechniques(skills);
  const next = nextToLearn(skills);
  const list = formatList(known.map((id) => techniqueNames[id]), lang);

  return (
    <section aria-labelledby="skills-heading">
      <h2 id="skills-heading">{t.title}</h2>
      <div class="skill-summary" style="min-height: 5.5rem">
        <p>
          <strong>{t.knownHeading}:</strong> {known.length ? list : t.none}
        </p>
        <p>
          <strong>{t.nextHeading}:</strong>{' '}
          {next ? <a href={links.learnTech[next]}>{techniqueNames[next]}</a> : t.allKnown}
        </p>
      </div>
      <ul class="skill-list">
        {TECHNIQUE_ORDER.map((id) => {
          const record = skills.techniques[id];
          const status = statusOf(record);
          return (
            <li key={id}>
              <span class="skill-name">
                {techniqueNames[id]}
                <small>{summaries[id]}</small>
                {record && record.solved > 0 && <small>{format(t.progress, { clean: record.clean, solved: record.solved })}</small>}
              </span>
              <span class={`skill-badge skill-badge--${id === next ? 'next' : status}`}>{id === next ? t.nextHeading : t.status[status]}</span>
              <a class="btn" href={links.learnTech[id]}>
                {status === 'known' || status === 'mastered' ? t.reviewLesson : t.startLesson}
              </a>
              <a class="btn btn--quiet" href={links.practiceTech[id]}>
                {t.practice}
              </a>
            </li>
          );
        })}
      </ul>
      <p class="muted">{t.localNote}</p>
    </section>
  );
}
