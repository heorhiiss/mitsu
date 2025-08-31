import { ComponentProps, ReactNode, RefObject } from 'react';
import { Position, SidePosition } from '../../components/absolute-position/AbsolutePosition.types';
import { Size } from '../../types/ui';

export interface DropdownProps extends ComponentProps<'ul'> {
  anchor: RefObject<HTMLElement | null>;
  children: ReactNode;
  isOpen: boolean;
  position: SidePosition | Position;
  closeOneClick?: boolean;
  ignoreAnchorClick?: boolean;
  size?: Size;
  onClose: () => void;
}
