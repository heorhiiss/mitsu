import { FC } from 'react';
import './styles.css';
import { SelectItemProps } from './SelectItem.types';
import { cn } from '../../../../utils/cn/cn';

const SelectItem: FC<SelectItemProps> = ({ size = 'medium', className, isSelected, ...props }) => {
  return (
    <li
      className={cn('select__item', 'light', size, className, isSelected && 'selected')}
      data-testid="option"
      role="option"
      {...props}
    />
  );
};

export default SelectItem;
