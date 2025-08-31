import { ControllerProps, FieldValues } from 'react-hook-form';
import type { Size } from '../../../../types/ui';
import type { SelectProps, Option } from '../../Select.types';

export interface SelectControllerProps<T extends FieldValues> extends Omit<ControllerProps<T>, 'render'> {
  options: Option[];
  selectProps?: Omit<SelectProps, 'options' | 'size'>;
  size?: Size;
}
