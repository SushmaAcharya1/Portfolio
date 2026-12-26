import type { Publication } from "../domain/publication";
import { getPortfolioDocument } from "../../content";

export function getPublications(): Publication[] {
  return getPortfolioDocument().publications as Publication[];
}
