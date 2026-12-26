import { getPortfolioDocument } from "./portfolio";
import type { SharedContentMap } from "../domain/content";

export type { SharedContentMap } from "../domain/content";

export function getSharedContent(): SharedContentMap {
  return getPortfolioDocument().content;
}

export { getPortfolioDocument } from "./portfolio";
