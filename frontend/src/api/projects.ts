import type { Project } from "../types/project";
import { staticPortfolio } from "./staticPortfolio";

export function getProjects(): Project[] {
  return staticPortfolio.projects;
}

export function getProjectBySlug(slug: string): Project | undefined {
  return staticPortfolio.projects.find((project) => project.slug === slug);
}
