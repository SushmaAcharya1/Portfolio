import { useDeferredValue, useMemo, useState } from "react";

import { getProjects } from "../api/projects";
import { EmptyState, Filter } from "../../../shared/index";
import { ProjectGrid } from "../components/ProjectGrid";
import { useContentValue } from "../../content/index";
import { useDebounce } from "../../../shared/index";
import { readSafely } from "../../../shared/index";
import { uniqueTags } from "../../../shared/index";

const hiddenProjectSlugs = new Set([
  "fastapi-services-analytics-testing",
  "data-visualisation-70000-records",
  "postgresql-etl-rag-document-search",
  "instagram-loneliness-happiness-social-comparison",
]);

export function Projects() {
  const { data: projects, error } = readSafely(getProjects);
  const copy = useContentValue("siteCopy");
  const [query, setQuery] = useState("");
  const [activeTag, setActiveTag] = useState("");
  const debouncedQuery = useDebounce(query, 150);
  const deferredQuery = useDeferredValue(debouncedQuery);

  const listedProjects = useMemo(
    () => projects?.filter((project) => !hiddenProjectSlugs.has(project.slug)) ?? [],
    [projects],
  );
  const tags = useMemo(() => uniqueTags(listedProjects), [listedProjects]);
  const filteredProjects = useMemo(() => {
    return listedProjects.filter((project) => {
      const matchesQuery =
        project.title.toLowerCase().includes(deferredQuery.toLowerCase()) ||
        project.stack.join(" ").toLowerCase().includes(deferredQuery.toLowerCase());
      const matchesTag = !activeTag || project.stack.includes(activeTag);
      return matchesQuery && matchesTag;
    });
  }, [activeTag, deferredQuery, listedProjects]);

  if (error || !projects) {
    return (
      <div className="page projects-page">
        <EmptyState title="Could not load projects" message="The projects list could not be loaded." />
      </div>
    );
  }

  return (
    <div className="page projects-page">
      <section className="section">
        <p className="section-intro">{copy.pages.projects.description}</p>
        <Filter
          activeTag={activeTag}
          onQueryChange={setQuery}
          onTagChange={setActiveTag}
          query={query}
          tags={tags}
        />
        <ProjectGrid projects={filteredProjects} />
      </section>
    </div>
  );
}
