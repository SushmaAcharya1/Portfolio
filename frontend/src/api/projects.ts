import type { Project } from "../types/project";
import { staticPortfolio } from "./staticPortfolio";

export function getProjects(options?: { featured?: boolean }): Project[] {
  return options?.featured ? staticPortfolio.projects.filter((project) => project.featured) : staticPortfolio.projects;
}

export function getProjectBySlug(slug: string): Project | undefined {
  return staticPortfolio.projects.find((project) => project.slug === slug);
}
