import { createContext, type ReactNode, useContext } from "react";

import { getSharedContent, type SharedContentMap } from "../api/content";

const ContentContext = createContext<SharedContentMap | null>(null);

export function ContentProvider({ children }: { children: ReactNode }) {
  const content = getSharedContent();

  return (
    <ContentContext.Provider value={content}>{children}</ContentContext.Provider>
  );
}

function useContent() {
  const context = useContext(ContentContext);
  if (!context) {
    throw new Error("useContent must be used inside ContentProvider.");
  }
  return context;
}

export function useSharedContentValue<K extends keyof SharedContentMap>(key: K): SharedContentMap[K] {
  return useContent()[key];
}
