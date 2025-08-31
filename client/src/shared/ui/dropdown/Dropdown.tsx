'use client';

import { FC, MouseEvent } from 'react';
import { DropdownProps } from './Dropdown.types';
import './styles.css';
import DetectOutsideClick from '../../components/detect-outside-click/DetectOutsideClick';
import AbsolutePosition from '../../components/absolute-position/AbsolutePosition';
import { Portal } from '../portal/Portal';
import { cn } from '../../utils/cn/cn';

const Dropdown: FC<DropdownProps> = ({
  children,
  anchor,
  isOpen,
  position,
  onClose,
  className,
  closeOneClick,
  onClick,
  ignoreAnchorClick,
  size = 'medium',
  ...props
}) => {
  if (!isOpen) return null;

  const handleDropdownClick = (e: MouseEvent<HTMLUListElement>) => {
    if (onClick) onClick(e);
    if (closeOneClick) onClose();
  };

  return (
    <Portal>
      <DetectOutsideClick onOutsideClick={onClose} ignore={ignoreAnchorClick ? [anchor] : []}>
        <AbsolutePosition anchor={anchor} dependenciesForRecalculation={[isOpen]} position={position} offset={5}>
          <ul
            className={cn('dropdown', 'light', className)}
            onClick={handleDropdownClick}
            data-testid="dropdown"
            {...props}
          >
            {children}
          </ul>
        </AbsolutePosition>
      </DetectOutsideClick>
    </Portal>
  );
};

export default Dropdown;
