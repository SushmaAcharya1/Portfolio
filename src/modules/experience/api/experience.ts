import type { Experience } from "../domain/experience";
import { getPortfolioDocument } from "../../content";

export function getExperience(): Experience[] {
  return getPortfolioDocument().experience as Experience[];
}
