import type { DependencyList } from "react";

type FetchState<T> = {
  data: T | null;
  loading: boolean;
  error: string | null;
};

export function useFetch<T>(fetcher: () => T, _deps: DependencyList = []): FetchState<T> {
  try {
    return { data: fetcher(), loading: false, error: null };
  } catch (error) {
    return {
      data: null,
      loading: false,
      error: error instanceof Error ? error.message : "Something went wrong.",
    };
  }
}
