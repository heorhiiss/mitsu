import type { ComponentProps, FC } from 'react';

export const UpChevronIcon: FC<ComponentProps<'svg'>> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 -960 960 960"
    height="24px"
    width="24px"
    fill="currentColor"
    {...props}
  >
    <path d="m280-400 200-200 200 200H280Z" />
  </svg>
);
