import type { ComponentProps, FC, ReactNode } from 'react';

import './Button.css';
import { cn } from '../../utils/cn/cn';
import { Link } from 'react-router-dom';
import { Size, Theme } from '../../types/ui';

interface Props extends ComponentProps<'button'> {
  children: ReactNode;
  href?: string;
  theme?: Theme;
  size?: Size;
  shape?: 'rounded' | 'square';
}

export const Button: FC<Props> = ({
  children,
  className,
  href,
  theme = 'blue',
  size = 'medium',
  shape = 'square',
  ...props
}) => {
  if (href) {
    return (
      <Link
        className={cn('button', className, `button--${theme}`, `button--${size}`, `button--${shape}`)}
        to={href}
        {...(props as ComponentProps<'a'>)}
      >
        {children}
      </Link>
    );
  }

  return (
    <button className={cn('button', className, `button--${theme}`, `button--${size}`, `button--${shape}`)} {...props}>
      {children}
    </button>
  );
};
