import { useDeferredValue, useMemo, useState } from "react";

import { getPublications } from "../api/publications";
import { EmptyState, Filter, SectionTitle, readSafely, useDebounce } from "../../../shared/index";
import { PublicationList } from "../components/PublicationList";
import { useContentValue } from "../../content/index";

const categories = ["Published work", "Presentations", "Evolving research interests"] as const;

export function Publications() {
  const { data, error } = readSafely(getPublications);
  const copy = useContentValue("siteCopy");
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("");
  const deferredQuery = useDeferredValue(useDebounce(query, 150));
  const filteredPublications = useMemo(() => {
    if (!data) {
      return [];
    }

    return data.filter((publication) => {
      const searchableText = [publication.title, publication.venue, publication.abstract, publication.tags.join(" ")]
        .join(" ")
        .toLowerCase();
      const matchesQuery = searchableText.includes(deferredQuery.toLowerCase());
      const matchesCategory = !activeCategory || publication.category === activeCategory;
      return matchesQuery && matchesCategory;
    });
  }, [activeCategory, data, deferredQuery]);

  if (error || !data) {
    return (
      <div className="page">
        <EmptyState title="Could not load publications" message="The research and publications data could not be loaded." />
      </div>
    );
  }

  return (
    <div className="page">
      <section className="section">
        <SectionTitle eyebrow={copy.pages.publications.eyebrow} title={copy.pages.publications.title} />
        <Filter
          activeTag={activeCategory}
          allOptionLabel="All publication types"
          onQueryChange={setQuery}
          onTagChange={setActiveCategory}
          query={query}
          searchLabel="Search publications"
          searchPlaceholder="Search titles, topics, or venues"
          selectLabel="Filter publications by type"
          tags={[...categories]}
        />
        <PublicationList publications={filteredPublications} />
      </section>
    </div>
  );
}
