import { getPublications } from "../api/publications";
import { EmptyState } from "../../../shared/index";
import { SectionTitle } from "../../../shared/index";
import { PublicationList } from "../components/PublicationList";
import { useContentValue } from "../../content/index";
import { readSafely } from "../../../shared/index";

export function Publications() {
  const { data, error } = readSafely(getPublications);
  const copy = useContentValue("siteCopy");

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
        <PublicationList publications={data} />
      </section>
    </div>
  );
}
