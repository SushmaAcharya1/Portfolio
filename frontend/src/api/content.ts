import { staticPortfolio, type SharedContentMap } from "./staticPortfolio";

export type { SharedContentMap } from "./staticPortfolio";

export function getSharedContent(): SharedContentMap {
  return staticPortfolio.content;
}
