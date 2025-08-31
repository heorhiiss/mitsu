import { FC } from 'react';
import './Range.css';
import { cn } from '../../utils/cn/cn';

export interface RangeProps {
  value: number;
  onChange: (value: number) => void;
  className?: string;
}

export const Range: FC<RangeProps> = ({ value, onChange, className }) => {
  return (
    <div className={cn('range', className)}>
      <div className="range__track">
        <div className="range__filled" style={{ width: value + '%' }} />
      </div>
      <div
        className="range__point"
        style={{
          left: `calc(${value}% - 8px)`,
        }}
      />
      <input
        className="range__input"
        type="range"
        step="0.001"
        min="0"
        max="100"
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
      />
    </div>
  );
};
