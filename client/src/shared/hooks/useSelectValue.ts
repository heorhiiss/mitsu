import { useState } from 'react';

export interface SelectOption {
  value: string;
  label: string;
}

export const useSelectValue = (defaultValue: string) => {
  const [selectedValue, setSelectedValue] = useState<string>(defaultValue);

  const handleSelectChange = (value: string) => {
    setSelectedValue(value);
  };

  return [selectedValue, handleSelectChange] as const;
};
