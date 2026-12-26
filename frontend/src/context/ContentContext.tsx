import { createContext, type ReactNode, useContext } from "react";

import { getSharedContent, type SharedContentMap } from "../api/content";

type ContentContextValue = SharedContentMap & {
  contentVersion: number;
  refreshContent: () => Promise<void>;
};

const ContentContext = createContext<ContentContextValue | null>(null);

export function ContentProvider({ children }: { children: ReactNode }) {
  const content = getSharedContent();

  return (
    <ContentContext.Provider
      value={{
        ...content,
        contentVersion: 0,
        refreshContent: async () => undefined,
      }}
    >
      {children}
    </ContentContext.Provider>
  );
}

export function useContent() {
  const context = useContext(ContentContext);
  if (!context) {
    throw new Error("useContent must be used inside ContentProvider.");
  }
  return context;
}

export function useSharedContentValue<K extends keyof SharedContentMap>(key: K): SharedContentMap[K] {
  return useContent()[key];
}
