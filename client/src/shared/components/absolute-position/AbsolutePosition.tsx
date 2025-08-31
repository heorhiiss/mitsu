import { type FC, useLayoutEffect, useRef, useState } from 'react';
import type { Position, AbsolutePositionProps } from './AbsolutePosition.types';
import './styles.css';
import calculatePosition from '../../utils/calculate-position/calculatePosition';

const AbsolutePosition: FC<AbsolutePositionProps> = ({
  children,
  anchor,
  position,
  dependenciesForRecalculation = [],
  offset = 0,
}) => {
  const containerEl = useRef<HTMLDivElement>(null);

  const [containerPosition, setPosition] = useState<Position>();

  useLayoutEffect(() => {
    if (anchor.current && containerEl.current) {
      if (typeof position === 'object') {
        setPosition(position);
        return;
      }

      const anchorPos = anchor.current.getBoundingClientRect();
      const containerPos = containerEl.current.getBoundingClientRect();

      const calculatedPos = calculatePosition(anchorPos, containerPos, position, offset);

      setPosition(calculatedPos);
    }
  }, dependenciesForRecalculation);

  return (
    <div
      className="absolute-position"
      style={{
        left: getPosition(containerPosition?.left),
        top: getPosition(containerPosition?.top),
        right: getPosition(containerPosition?.right),
        bottom: getPosition(containerPosition?.bottom),
      }}
      ref={containerEl}
    >
      {children}
    </div>
  );
};

function getPosition(pos?: number) {
  return pos ? pos + 'px' : 'unset';
}

export default AbsolutePosition;
