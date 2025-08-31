const RETRIES_LIMIT = 3;

// @ts-ignore
export const retry = async <T>(fn: () => Promise<T>, onError?: (e: unknown) => void): Promise<T> => {
  let retires = 0;

  let error: unknown;

  while (retires < RETRIES_LIMIT) {
    try {
      return await fn();
    } catch (e) {
      error = e;
      retires++;
    }
  }

  // @ts-ignore
  if (onError) return onError(error);

  throw error;
};
