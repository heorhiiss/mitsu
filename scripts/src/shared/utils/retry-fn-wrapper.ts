import { retry } from "./retry";

export const retryFnWrapper = <T, TArgs extends any[]>(
  fn: (...args: TArgs) => Promise<T>
): ((...args: TArgs) => Promise<T>) => {
  return async (...args: TArgs) => {
    return retry(() => fn(...args));
  };
};
