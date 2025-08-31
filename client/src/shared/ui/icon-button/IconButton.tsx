import { forwardRef, ForwardRefExoticComponent, Ref, type ComponentProps, type FC, type ReactNode } from 'react';

import './IconButton.css';
import { cn } from '../../utils/cn/cn';
import { Link } from 'react-router-dom';
import { Size } from '../../types/ui';

interface Props extends ComponentProps<'button'> {
  children: ReactNode;
  href?: string;
  theme?: 'blue' | 'dark' | 'transparent';
  shape?: 'rounded' | 'square';
  size?: Size;
}

export const IconButton: ForwardRefExoticComponent<Props> = forwardRef(
  ({ children, className, href, theme = 'transparent', shape = 'rounded', size = 'medium', ...props }, ref) => {
    if (href) {
      return (
        <Link
          ref={ref as Ref<HTMLAnchorElement>}
          className={cn(
            'icon-button',
            `icon-button--${theme}`,
            `icon-button--${shape}`,
            `icon-button--${size}`,
            className,
          )}
          to={href}
          {...(props as ComponentProps<'a'>)}
        >
          {children}
        </Link>
      );
    }

    return (
      <button
        ref={ref as Ref<HTMLButtonElement>}
        className={cn(
          'icon-button',
          `icon-button--${theme}`,
          `icon-button--${shape}`,
          `icon-button--${size}`,
          className,
        )}
        {...props}
      >
        {children}
      </button>
    );
  },
);
