import type { ComponentProps, FC } from 'react';

export const PlayIcon: FC<ComponentProps<'svg'>> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 -960 960 960"
    height="24px"
    width="24px"
    fill="currentColor"
    {...props}
  >
    <path d="M320-200v-560l440 280-440 280Z" />
  </svg>
);
