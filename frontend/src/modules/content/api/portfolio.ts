import snapshot from "../data/portfolio-public.json";
import type { PortfolioDocument } from "../domain/content";

export function getPortfolioDocument(): PortfolioDocument {
  return snapshot as unknown as PortfolioDocument;
}
