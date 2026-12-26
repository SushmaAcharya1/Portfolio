import snapshot from "../data/portfolio-public.json";
import type { PortfolioContentMap } from "../types/content";
import type { Blog } from "../types/blog";
import type { Experience } from "../types/experience";
import type { Profile } from "../types/profile";
import type { Project } from "../types/project";
import type { Publication } from "../types/publication";
import type { SkillCategory } from "../types/skill";

type StaticPortfolio = {
  content: Pick<PortfolioContentMap, "aboutPage" | "achievements" | "siteCopy">;
  profile: Profile;
  projects: Project[];
  publications: Publication[];
  experience: Experience[];
  skills: SkillCategory[];
  blogs: Blog[];
};

export const staticPortfolio = snapshot as unknown as StaticPortfolio;
export type SharedContentMap = StaticPortfolio["content"];
