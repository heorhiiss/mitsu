import type { FC } from 'react';
import './ProgressRing.css';

interface Props {
  percentage: number;
}

export const ProgressRing: FC<Props> = ({ percentage }) => {
  return (
    <svg
      className="progress-ring"
      viewBox="0 0 36 36"
      // @ts-ignore
      style={{ '--percent': percentage }}
    >
      <circle className="bg" cx="18" cy="18" r="15.915"></circle>
      <circle className="progress" cx="18" cy="18" r="15.915"></circle>
    </svg>
  );
};
