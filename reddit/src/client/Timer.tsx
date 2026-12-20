import { useEffect, useState } from 'preact/hooks';
import { formatTime } from './format';

interface Props {
  /** Reads the current elapsed time. Kept outside so the board does not re-render every tick. */
  read: () => number;
  running: boolean;
  label: string;
}

export function Timer({ read, running, label }: Props) {
  const [ms, setMs] = useState(read());

  useEffect(() => {
    setMs(read());
    if (!running) return;
    const id = setInterval(() => setMs(read()), 500);
    return () => clearInterval(id);
  }, [running, read]);

  return (
    <time class="timer" aria-label={`${label}: ${formatTime(ms)}`}>
      {formatTime(ms)}
    </time>
  );
}
