import { ComponentProps } from 'react';
import { Size } from '../../../../types/ui';

export interface SelectItemProps extends ComponentProps<'li'> {
  size?: Size;
  isSelected: boolean;
}
