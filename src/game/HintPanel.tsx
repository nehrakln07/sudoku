import { cellName, explainFacts, regionText } from './hintText';
import type { Messages } from '../i18n';
import { format } from '../i18n/format';
import type { TechniqueId } from '../engine/types';
import type { SiteLinks } from './links';
import type { HintView } from './state';

interface Props {
  view: HintView;
  lang: string;
  labels: Messages['features'];
  techniqueNames: Messages['game']['techniques'];
  techniqueSummaries: Record<TechniqueId, string>;
  links: SiteLinks;
  onMore: () => void;
  onApply: () => void;
  onClose: () => void;
}

export function HintPanel({ view, lang, labels, techniqueNames, techniqueSummaries, links, onMore, onApply, onClose }: Props) {
  const { hint, stage } = view;
  const t = labels.hint;
  const region = regionText(t, lang, hint.region);
  const named = hint.technique && hint.technique !== 'advanced' ? hint.technique : null;
  const target = cellName(t, hint.cell);

  let body = '';
  if (hint.kind === 'mistake') {
    body = stage === 1 ? format(t.lookMistake, { region }) : stage === 2 ? format(t.mistakeDetail, { cell: target }) : format(t.mistakeWhy, { cell: target });
  } else if (hint.kind === 'advanced') {
    body =
      stage === 1
        ? format(t.lookAdvanced, { region })
        : stage === 2
          ? t.advancedDetail
          : format(t.advancedWhy, { cell: target, digit: hint.placement?.digit ?? '' });
  } else if (named && hint.facts) {
    body =
      stage === 1
        ? format(t.look, { region })
        : stage === 2
          ? format(t.techniqueLine, { technique: techniqueNames[named], summary: techniqueSummaries[named] })
          : explainFacts(hint.facts, t, labels.explain, lang);
  }

  const showLink = stage >= 2 && named;
  const link = showLink ? links.strategyTech[named!] : links.strategy;
  const linkText = showLink ? format(t.learn, { technique: techniqueNames[named!] }) : t.browse;

  return (
    <section class="hint-panel" aria-labelledby="hint-stage">
      <p class="hint-panel__stage" id="hint-stage">
        <span class="hint-panel__dots" aria-hidden="true">
          {[1, 2, 3].map((n) => (
            <i key={n} class={n <= stage ? 'on' : undefined} />
          ))}
        </span>
        {format(t.stage, { n: stage })}
      </p>
      <p class="hint-panel__body" aria-live="polite">
        {body}
      </p>
      {stage === 3 && hint.kind === 'step' && (
        <ul class="hint-legend" aria-label={t.legendLabel}>
          <li>
            <span class="swatch swatch--a" aria-hidden="true" /> {t.legend.pattern}
          </li>
          <li>
            <span class="swatch swatch--x" aria-hidden="true" /> {t.legend.remove}
          </li>
          {hint.placement && hint.placement.digit !== 0 && (
            <li>
              <span class="swatch swatch--t" aria-hidden="true" /> {t.legend.answer}
            </li>
          )}
        </ul>
      )}
      <div class="hint-panel__actions">
        {stage < 3 ? (
          <button type="button" class="btn btn--primary" onClick={onMore}>
            {t.moreHelp}
          </button>
        ) : (
          <button type="button" class="btn btn--primary" onClick={onApply}>
            {t.apply}
          </button>
        )}
        <a class="btn btn--quiet" href={link}>
          {linkText}
        </a>
        <button type="button" class="btn btn--quiet" onClick={onClose}>
          {t.close}
        </button>
      </div>
    </section>
  );
}
