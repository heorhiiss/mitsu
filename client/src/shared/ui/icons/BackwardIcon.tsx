import { type ComponentProps, type FC } from 'react';

export const BackwardIcon: FC<ComponentProps<'svg'>> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 -960 960 960"
    height="24px"
    width="24px"
    fill="currentColor"
    {...props}
  >
    <path d="M860-240 500-480l360-240v480Zm-400 0L100-480l360-240v480Z" />
  </svg>
);
