import { Link } from "react-router-dom";

import type { Project } from "../domain/project";
import { formatStack } from "../../../shared/index";
import { Badge } from "../../../shared/index";
import { Card } from "../../../shared/index";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Card className="project-card">
      <div className="project-card__meta">
        <Badge>{project.year}</Badge>
        <span>{project.status}</span>
      </div>
      <h3>{project.title}</h3>
      <p>{project.summary}</p>
      <p className="muted">{formatStack(project.stack)}</p>
      <Link className="text-link" to={`/projects/${project.slug}`}>
        View details
      </Link>
    </Card>
  );
}

