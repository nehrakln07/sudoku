import { useState } from 'preact/hooks';
import { DIFFICULTIES } from '../engine/types';
import { format } from '../i18n/format';
import { formatNumber } from '../i18n/intl';
import type { GameLabels, Messages } from '../i18n';
import { earnedMilestones, markSeen, seenMilestones, type MilestoneId } from './milestones';
import { summariseSkill } from './skill';
import { loadSkills } from './skills';
import type { SiteLinks } from './links';
import { averageMs, currentStreak, formatTime, type Stats } from './stats';

interface Props {
  stats: Stats | null;
  labels: GameLabels;
  features: Messages['features'];
  today: string;
  blocked: boolean;
  links: SiteLinks;
  lang: string;
}

export function StatsPanel({ stats, labels, features, today, blocked, links, lang }: Props) {
  const dash = '–';
  const [fresh, setFresh] = useState<MilestoneId[]>([]);
  const skill = stats ? summariseSkill(stats) : null;
  const earned = stats ? earnedMilestones(stats, loadSkills()) : [];

  // Milestones are shown quietly in here. Opening the panel counts as seeing them.
  const onToggle = (open: boolean) => {
    if (!open) return;
    const seen = seenMilestones();
    setFresh(earned.filter((id) => !seen.includes(id)));
    markSeen(earned);
  };

  return (
    <details class="stats" onToggle={(e) => onToggle((e.currentTarget as HTMLDetailsElement).open)}>
      <summary>{labels.stats.title}</summary>
      <div class="stats__body">
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th scope="col">{labels.stats.difficulty}</th>
                <th scope="col">{labels.stats.played}</th>
                <th scope="col">{labels.stats.wins}</th>
                <th scope="col">{labels.stats.best}</th>
                <th scope="col">{labels.stats.average}</th>
              </tr>
            </thead>
            <tbody>
              {DIFFICULTIES.map((d) => {
                const level = stats?.levels[d];
                const avg = level ? averageMs(level) : null;
                return (
                  <tr key={d}>
                    <th scope="row">{labels.difficulties[d]}</th>
                    <td>{level?.played ?? 0}</td>
                    <td>{level?.wins ?? 0}</td>
                    <td>{level?.bestMs != null ? formatTime(level.bestMs) : dash}</td>
                    <td>{avg != null ? formatTime(avg) : dash}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p>
          {labels.stats.currentStreak}:{' '}
          <strong>{format(labels.stats.days, { count: stats ? currentStreak(stats, today) : 0 }, lang)}</strong>
          <br />
          {labels.stats.longestStreak}: <strong>{format(labels.stats.days, { count: stats?.daily.longest ?? 0 }, lang)}</strong>
        </p>

        <h2>{features.rating.title}</h2>
        {skill && skill.rating !== null ? (
          <>
            <p>
              <strong class="rating-number">{formatNumber(skill.rating, lang)}</strong>
              {skill.provisional && <span class="muted"> · {features.rating.provisional}</span>}
            </p>
            {skill.suggested && (
              <p>
                {format(features.rating.suggested, { level: labels.difficulties[skill.suggested] })}{' '}
                <a href={links.levels[skill.suggested]}>{format(features.rating.play, { level: labels.difficulties[skill.suggested] })}</a>
              </p>
            )}
          </>
        ) : (
          <p>{features.rating.empty}</p>
        )}
        <p class="muted">{features.rating.note}</p>

        <h2>{features.milestones.title}</h2>
        {earned.length === 0 ? (
          <p>{features.milestones.none}</p>
        ) : (
          <ul class="milestones">
            {earned.map((id) => (
              <li key={id}>
                {features.milestones.items[id]}
                {fresh.includes(id) && <span class="skill-badge skill-badge--next"> {features.milestones.new}</span>}
              </li>
            ))}
          </ul>
        )}
        <p class="muted">{blocked ? labels.stats.storageBlocked : labels.stats.note}</p>
      </div>
    </details>
  );
}
