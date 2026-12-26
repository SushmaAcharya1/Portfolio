type FetchState<T> = {
  data: T | null;
  error: string | null;
};

export function readSafely<T>(fetcher: () => T): FetchState<T> {
  try {
    return { data: fetcher(), error: null };
  } catch (error) {
    return {
      data: null,
      error: error instanceof Error ? error.message : "Something went wrong.",
    };
  }
}
