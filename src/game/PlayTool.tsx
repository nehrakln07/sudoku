import type { ComponentType } from 'preact';
import { useEffect, useState } from 'preact/hooks';
import { analyseCustom, type CustomResult } from '../engine/custom';
import type { Puzzle, TechniqueId } from '../engine/types';
import type { GameLabels, Messages } from '../i18n';
import { format } from '../i18n/format';
import { buildShareUrl, encodePuzzle, parseShareHash } from '../lib/puzzleCode';
import Game from './Game';
import type { SiteLinks } from './links';
import { copyText } from './share';
import { formatTime } from './stats';

interface Props {
  lang: string;
  siteName: string;
  pageUrl: string;
  labels: GameLabels;
  features: Messages['features'];
  techniqueSummaries: Record<TechniqueId, string>;
  links: SiteLinks;
}

const EXAMPLE = '070090000004000000009000703080009000000302000632004080000000016800027004400010507';

/** Import by typing, pasting, photo or shared link, then play with every feature. */
export default function PlayTool(props: Props) {
  const t = props.features.play;
  const [tab, setTab] = useState<'type' | 'photo'>('type');
  const [text, setText] = useState('');
  const [error, setError] = useState('');
  const [started, setStarted] = useState<{ puzzle: Puzzle; challengeMs: number | null } | null>(null);
  const [copied, setCopied] = useState('');
  const [Photo, setPhoto] = useState<ComponentType<{ labels: Messages['features']['photo']; onUse: (givens: string) => void; lang: string }> | null>(null);

  const messageFor = (result: CustomResult): string => {
    switch (result.status) {
      case 'format':
        return t.errorFormat;
      case 'conflict':
        return t.errorConflict;
      case 'none':
        return t.errorNone;
      case 'multiple':
        return t.errorMultiple;
      default:
        return '';
    }
  };

  const start = (givens: string, challengeMs: number | null = null): boolean => {
    const result = analyseCustom(givens);
    if (result.status !== 'ok') {
      setError(messageFor(result));
      return false;
    }
    setError('');
    setStarted({ puzzle: result.puzzle, challengeMs });
    history.replaceState(null, '', `#p=${encodePuzzle(result.puzzle.givens)}${challengeMs ? `&t=${challengeMs}` : ''}`);
    return true;
  };

  // A shared link opens straight into the puzzle.
  useEffect(() => {
    if (!location.hash.includes('p=')) return;
    const shared = parseShareHash(location.hash);
    if (!shared || !start(shared.givens, shared.challengeMs)) setError(t.invalidLink);
  }, []);

  useEffect(() => {
    if (tab === 'photo' && !Photo) {
      // The photo reader is a separate chunk, fetched only when this tab is opened.
      import('../photo/PhotoImport').then((m) => setPhoto(() => m.default));
    }
  }, [tab]);

  if (started) {
    const { puzzle, challengeMs } = started;
    return (
      <div>
        {challengeMs && <p class="message" role="status">{format(t.challengeBanner, { time: formatTime(challengeMs) })}</p>}
        <p class="muted">{format(t.rated, { difficulty: props.labels.difficulties[puzzle.difficulty] })}</p>
        <Game
          key={puzzle.id}
          mode="custom"
          puzzle={puzzle}
          lang={props.lang}
          siteName={props.siteName}
          pageUrl={props.pageUrl}
          playUrl={props.pageUrl}
          challenge={challengeMs ? { ms: challengeMs } : undefined}
          labels={props.labels}
          features={props.features}
          techniqueSummaries={props.techniqueSummaries}
          links={props.links}
        />
        <p class="tool-row">
          <button
            type="button"
            class="btn"
            onClick={async () => setCopied((await copyText(buildShareUrl(props.pageUrl, puzzle.givens))) ? props.features.share.linkCopied : props.features.share.linkFailed)}
          >
            {props.features.share.copyLink}
          </button>
          <button
            type="button"
            class="btn"
            onClick={() => {
              history.replaceState(null, '', location.pathname);
              setStarted(null);
              setCopied('');
            }}
          >
            {t.another}
          </button>
        </p>
        <p role="status" aria-live="polite">{copied}</p>
      </div>
    );
  }

  return (
    <div class="tool-panel">
      <div class="tabs" role="tablist">
        {(['type', 'photo'] as const).map((id) => (
          <button key={id} type="button" role="tab" class="btn" aria-selected={tab === id} onClick={() => setTab(id)}>
            {id === 'type' ? t.tabType : t.tabPhoto}
          </button>
        ))}
      </div>

      {tab === 'type' ? (
        <div class="field" role="tabpanel">
          <label for="play-text">{t.inputLabel}</label>
          <textarea id="play-text" value={text} spellcheck={false} onInput={(e) => setText((e.target as HTMLTextAreaElement).value)} aria-describedby="play-help" />
          <p class="muted" id="play-help">{t.inputHelp}</p>
          <div class="tool-row">
            <button type="button" class="btn btn--primary" onClick={() => start(text)}>
              {t.start}
            </button>
            <button type="button" class="btn" onClick={() => setText(EXAMPLE)}>
              {t.example}
            </button>
          </div>
        </div>
      ) : (
        <div role="tabpanel">
          {Photo ? <Photo labels={props.features.photo} lang={props.lang} onUse={(givens) => start(givens)} /> : <p class="message">{props.features.photo.reading}</p>}
        </div>
      )}
      <div role="alert">{error && <p class="message message--error">{error}</p>}</div>
    </div>
  );
}
