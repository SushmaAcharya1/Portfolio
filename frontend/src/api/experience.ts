import type { Experience } from "../types/experience";
import { staticPortfolio } from "./staticPortfolio";

export function getExperience(): Experience[] {
  return staticPortfolio.experience;
}
