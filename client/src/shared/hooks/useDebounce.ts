import { useCallback } from 'react';
import { debounce } from '../utils/debounce';

export const useDebounce = <T extends any[]>(fn: (...args: T) => void, ms: number, deps = []) => {
  return useCallback(debounce(fn, ms), deps);
};
