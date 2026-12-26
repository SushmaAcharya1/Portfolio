import type { SkillCategory } from "../types/skill";
import { staticPortfolio } from "./staticPortfolio";

export function getSkills(): SkillCategory[] {
  return staticPortfolio.skills;
}
