import { type ComponentProps, type FC } from 'react';

export const ForwardIcon: FC<ComponentProps<'svg'>> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 -960 960 960"
    height="24px"
    width="24px"
    fill="currentColor"
    {...props}
  >
    <path d="M100-240v-480l360 240-360 240Zm400 0v-480l360 240-360 240Z" />
  </svg>
);
