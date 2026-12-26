import type { Project } from "../domain/project";
import { getPortfolioDocument } from "../../content";

export function getProjects(): Project[] {
  return getPortfolioDocument().projects as Project[];
}

export function getProjectBySlug(slug: string): Project | undefined {
  return getProjects().find((project) => project.slug === slug);
}
