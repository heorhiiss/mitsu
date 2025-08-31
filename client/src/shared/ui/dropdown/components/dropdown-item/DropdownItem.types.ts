import { ComponentProps, ReactNode } from 'react';
import { Size } from '../../../../types/ui';

export interface DropdownItemProps extends ComponentProps<'li'> {
  children: ReactNode;
  startIcon?: ReactNode;
  endIcon?: ReactNode;
  size?: Size;
}
