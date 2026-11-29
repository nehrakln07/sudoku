import { useEffect, useState } from 'preact/hooks';
import { dailyIndexFor, utcDateString } from '../engine/daily';
import { DIFFICULTIES, type Difficulty, type Puzzle, type TechniqueId } from '../engine/types';
import type { GameLabels, Messages } from '../i18n';
import { format } from '../i18n/format';
import Game from './Game';
import type { SiteLinks } from './links';
import { loadPuzzleAt } from './puzzles';

interface Props {
  lang: string;
  siteName: string;
  siteHref: string;
  dailyUrl: string;
  puzzle: Puzzle;
  date: string;
  labels: GameLabels;
  features: Messages['features'];
  techniqueSummaries: Record<TechniqueId, string>;
  links: SiteLinks;
}

/** The iframe widget: today's puzzle, or today's puzzle of a chosen difficulty (?difficulty=hard). */
export default function EmbedGame(props: Props) {
  const [custom, setCustom] = useState<Puzzle | null>(null);

  useEffect(() => {
    const wanted = new URLSearchParams(location.search).get('difficulty') as Difficulty | null;
    if (!wanted || !DIFFICULTIES.includes(wanted)) return;
    const { chunk, offset } = dailyIndexFor(utcDateString(new Date()));
    loadPuzzleAt(wanted, chunk, offset).then(setCustom).catch(() => undefined);
  }, []);

  const shared = {
    lang: props.lang,
    siteName: props.siteName,
    pageUrl: props.dailyUrl,
    playUrl: props.dailyUrl,
    labels: props.labels,
    features: props.features,
    techniqueSummaries: props.techniqueSummaries,
    links: props.links,
    compact: true,
  };

  return (
    <div class="embed__wrap">
      {custom ? (
        <Game key={custom.id} mode="custom" puzzle={custom} {...shared} />
      ) : (
        <Game mode="daily" puzzle={props.puzzle} daily={{ date: props.date, live: true }} {...shared} />
      )}
      <p class="embed__credit">
        <a href={props.siteHref}>{format(props.features.embed.poweredBy, { site: props.siteName })}</a>
      </p>
    </div>
  );
}
