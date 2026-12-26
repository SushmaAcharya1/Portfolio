import type { SkillCategory } from "../domain/skill";
import { getPortfolioDocument } from "../../content";

export function getSkills(): SkillCategory[] {
  return getPortfolioDocument().skills as SkillCategory[];
}
