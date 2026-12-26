import type { Publication } from "../types/publication";
import { staticPortfolio } from "./staticPortfolio";

export function getPublications(): Publication[] {
  return staticPortfolio.publications;
}
