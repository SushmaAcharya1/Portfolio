import { useParams } from "react-router-dom";

import { getProjectBySlug } from "../api/projects";
import { EmptyState } from "../../../shared/index";
import { ProjectDetails } from "../components/ProjectDetails";
import { readSafely } from "../../../shared/index";

export function ProjectDetailsPage() {
  const { slug = "" } = useParams();
  const { data: project, error } = readSafely(() => getProjectBySlug(slug));

  if (error) {
    return (
      <div className="page">
        <EmptyState title="Could not load project" message="The project details could not be loaded." />
      </div>
    );
  }

  if (!project) {
    return (
      <div className="page">
        <EmptyState title="Project not found" message="The project you requested does not exist." />
      </div>
    );
  }

  return (
    <div className="page">
      <ProjectDetails project={project} />
    </div>
  );
}
