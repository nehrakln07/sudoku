import { format } from '../i18n/format';
import type { GameLabels } from '../i18n';

interface Props {
  counts: number[];
  labels: GameLabels;
  notesMode: boolean;
  focusMode?: boolean;
  focusDigit?: number;
  padFocusLabel?: string;
  /** Overrides the spoken label of every key, e.g. "Remove {digit}". */
  ariaTemplate?: string;
  disabled: boolean;
  onDigit: (digit: number) => void;
}

export function NumberPad({ counts, labels, notesMode, focusMode, focusDigit, padFocusLabel, ariaTemplate, disabled, onDigit }: Props) {
  return (
    <div class="pad" role="group" aria-label={labels.padLabel}>
      {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((d) => {
        const remaining = Math.max(0, 9 - counts[d]);
        return (
          <button
            type="button"
            key={d}
            class="pad__key"
            disabled={(disabled && !focusMode) || (remaining === 0 && !notesMode && !focusMode)}
            aria-pressed={focusMode ? focusDigit === d : undefined}
            aria-label={
              ariaTemplate
                ? format(ariaTemplate, { digit: d })
                : focusMode && padFocusLabel
                ? format(padFocusLabel, { digit: d })
                : format(notesMode ? labels.padDigitNotes : labels.padDigit, { digit: d, remaining })
            }
            onClick={() => onDigit(d)}
          >
            <span class="pad__digit" aria-hidden="true">
              {d}
            </span>
            <span class="pad__left" aria-hidden="true">
              {remaining}
            </span>
          </button>
        );
      })}
    </div>
  );
}
