import type { ComponentChildren } from 'preact';
import { useEffect, useRef } from 'preact/hooks';
import { format } from '../i18n/format';
import type { GameLabels } from '../i18n';
import { formatTime } from './stats';

interface Props {
  open: boolean;
  labels: GameLabels;
  elapsedMs: number;
  mistakes: number;
  hints: number;
  newBest: boolean;
  streak: number | null;
  shareStatus: string;
  practiceHref: string | null;
  reviewLabel?: string;
  onReview?: () => void;
  children?: ComponentChildren;
  onShare: () => void;
  onNew: () => void;
  onClose: () => void;
}

export function WinDialog(props: Props) {
  const { open, labels, elapsedMs, mistakes, hints, newBest, streak, shareStatus, practiceHref } = props;
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      if (typeof dialog.showModal === 'function') dialog.showModal();
      else dialog.setAttribute('open', '');
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  return (
    <dialog ref={ref} class="dialog" aria-labelledby="win-title" onClose={props.onClose}>
      <h2 id="win-title">{labels.win.title}</h2>
      {newBest && <p class="dialog__best">{labels.win.newBest}</p>}
      <dl class="dialog__stats">
        <div>
          <dt>{labels.win.time}</dt>
          <dd>{formatTime(elapsedMs)}</dd>
        </div>
        <div>
          <dt>{labels.win.mistakes}</dt>
          <dd>{mistakes}</dd>
        </div>
        <div>
          <dt>{labels.win.hints}</dt>
          <dd>{hints}</dd>
        </div>
      </dl>
      {props.children}
      {streak !== null && streak > 0 && <p>{format(labels.win.streak, { count: streak })}</p>}
      <p class="dialog__status" role="status">
        {shareStatus}
      </p>
      <div class="dialog__actions">
        <button type="button" class="btn btn--primary" onClick={props.onShare}>
          {labels.win.share}
        </button>
        {practiceHref ? (
          <a class="btn" href={practiceHref}>
            {labels.win.practice}
          </a>
        ) : (
          <button type="button" class="btn" onClick={props.onNew}>
            {labels.newPuzzle}
          </button>
        )}
        {props.onReview && (
          <button type="button" class="btn" onClick={props.onReview}>
            {props.reviewLabel}
          </button>
        )}
        <button type="button" class="btn btn--quiet" onClick={props.onClose}>
          {labels.win.close}
        </button>
      </div>
    </dialog>
  );
}
