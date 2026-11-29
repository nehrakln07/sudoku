import { useEffect, useState } from 'preact/hooks';
import { formatTime } from './stats';

interface Props {
  clock: { current: { ms: number } };
  running: boolean;
  label: string;
}

/** Self-contained so the board does not re-render every tick. */
export function Timer({ clock, running, label }: Props) {
  const [ms, setMs] = useState(clock.current.ms);

  useEffect(() => {
    setMs(clock.current.ms);
    if (!running) return;
    let last = performance.now();
    const advance = () => {
      const now = performance.now();
      if (document.visibilityState === 'visible') clock.current.ms += now - last;
      last = now;
      setMs(clock.current.ms);
    };
    const id = setInterval(advance, 250);
    return () => {
      clearInterval(id);
      advance();
    };
  }, [running]);

  return (
    <time class="timer" aria-label={`${label}: ${formatTime(ms)}`}>
      {formatTime(ms)}
    </time>
  );
}
