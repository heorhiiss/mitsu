import { Controller, FieldValues } from 'react-hook-form';
import { SelectControllerProps } from './types';
import Select from '../../Select';
import { Option } from '../../Select.types';

const SelectController = <T extends FieldValues>({
  options,
  selectProps,
  size,
  ...props
}: SelectControllerProps<T>) => {
  return (
    <Controller
      {...props}
      render={({ field }) => {
        const onChange = (option: Option) => {
          field.onChange(option.value);
        };

        return <Select size={size} options={options} {...selectProps} {...field} onChange={onChange} />;
      }}
    />
  );
};

export default SelectController;
