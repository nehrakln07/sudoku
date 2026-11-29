import type { ComponentChildren } from 'preact';

function Svg({ children, flip = false }: { children: ComponentChildren; flip?: boolean }) {
  return (
    <svg
      class={flip ? 'icon icon--flip' : 'icon'}
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {children}
    </svg>
  );
}

export const UndoIcon = () => (
  <Svg flip>
    <path d="M9 14L4 9l5-5" />
    <path d="M4 9h10a6 6 0 010 12h-3" />
  </Svg>
);
export const RedoIcon = () => (
  <Svg flip>
    <path d="M15 14l5-5-5-5" />
    <path d="M20 9H10a6 6 0 000 12h3" />
  </Svg>
);
export const EraseIcon = () => (
  <Svg>
    <path d="M3 17l9-9 6 6-5 5H6z" />
    <path d="M11 21h10" />
  </Svg>
);
export const PencilIcon = () => (
  <Svg>
    <path d="M4 20l1-4L16 5l3 3L8 19z" />
  </Svg>
);
export const BulbIcon = () => (
  <Svg>
    <path d="M9 18h6M10 21h4" />
    <path d="M12 3a6 6 0 00-4 10c1 1 1 2 1 3h6c0-1 0-2 1-3a6 6 0 00-4-10z" />
  </Svg>
);
export const PauseIcon = () => (
  <Svg>
    <path d="M8 5v14M16 5v14" />
  </Svg>
);
export const PlayIcon = () => (
  <Svg>
    <path d="M7 4l13 8-13 8z" />
  </Svg>
);
export const ResultsIcon = () => (
  <Svg>
    <path d="M6 4h12v4a6 6 0 01-12 0z" />
    <path d="M9 20h6M12 14v6M6 6H3v1a3 3 0 003 3M18 6h3v1a3 3 0 01-3 3" />
  </Svg>
);
