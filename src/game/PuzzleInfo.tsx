import { useState } from 'preact/hooks';
import { ratePuzzle, type Rating } from '../engine/rater';
import { parseGrid } from '../engine/grid';
import { TECHNIQUE_ORDER, type Puzzle } from '../engine/types';
import type { Messages } from '../i18n';
import { format } from '../i18n/format';
import type { SiteLinks } from './links';

interface Props {
  puzzle: Puzzle;
  labels: Messages['features']['info'];
  techniqueNames: Messages['game']['techniques'];
  links: SiteLinks;
  /** Imported puzzles are checked instead of assumed to be guess-free. */
  custom: boolean;
}

/** The "no guessing" promise, plus a spoiler-guarded list of the techniques the puzzle needs. */
export function PuzzleInfo({ puzzle, labels, techniqueNames, links, custom }: Props) {
  const [rating, setRating] = useState<Rating | null>(() => (custom ? ratePuzzle(parseGrid(puzzle.givens)) : null));
  const current = rating;

  const reveal = (open: boolean) => {
    if (open && !rating) setRating(ratePuzzle(parseGrid(puzzle.givens)));
  };

  const guaranteed = custom ? (current ? current.solvedByLogic : true) : true;
  return (
    <div>
      <p class="game__guarantee">{custom ? (guaranteed ? labels.customGuarantee : labels.customNeedsGuessing) : labels.guarantee}</p>
      <details class="game__info" onToggle={(e) => reveal((e.currentTarget as HTMLDetailsElement).open)}>
        <summary>{labels.techniquesSummary}</summary>
        <p class="muted">{labels.techniquesWarning}</p>
        {current &&
          (current.hardest ? (
            <ul class="tech-list">
              {TECHNIQUE_ORDER.filter((id) => current.counts[id]).map((id) => (
                <li key={id}>
                  <a href={links.strategyTech[id]}>{format(labels.times, { technique: techniqueNames[id], count: current.counts[id]! })}</a>
                </li>
              ))}
              {!current.solvedByLogic && <li class="muted">{labels.beyond}</li>}
            </ul>
          ) : (
            <p>{labels.none}</p>
          ))}
        {current?.hardest && <p>{format(labels.hardest, { technique: techniqueNames[current.hardest] })}</p>}
      </details>
    </div>
  );
}
