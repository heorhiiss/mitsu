import { type ComponentProps } from 'react';
import type { Size } from '../../types/ui';

export interface Option {
  value: string;
  label: string;
}

export interface SelectProps extends Omit<ComponentProps<'div'>, 'onChange'> {
  options: readonly Option[] | Option[];
  value: string;
  size?: Size;
  itemProps?: ComponentProps<'li'>;
  containerProps?: ComponentProps<'ul'>;
  i18n?: boolean;
  onChange: (option: Option) => void;
  renderItemLabel?: (option: Option) => string;
  renderSelectedLabel?: (option: Option) => string;
}
