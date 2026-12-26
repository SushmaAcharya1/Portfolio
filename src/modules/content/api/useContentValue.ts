import { useSharedContentValue } from "./ContentContext";
import type { SharedContentMap } from "./content";

export function useContentValue<K extends keyof SharedContentMap>(key: K): SharedContentMap[K] {
  return useSharedContentValue(key);
}
