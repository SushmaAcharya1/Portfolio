import { getExperience } from "../api/experience";
import { EmptyState } from "../../../shared/index";
import { ExperienceTimeline } from "../components/Timeline";
import { useContentValue } from "../../content/index";
import { readSafely } from "../../../shared/index";

export function ExperiencePage() {
  const { data, error } = readSafely(getExperience);
  const copy = useContentValue("siteCopy");

  if (error || !data) {
    return (
      <div className="page">
        <EmptyState title="Could not load experience" message="The experience timeline could not be loaded." />
      </div>
    );
  }

  return (
    <div className="page">
      <section className="section">
        <div className="section-heading section-heading--experience-page">
          <h2 className="section-heading__inline-copy">{copy.pages.experience.title}</h2>
        </div>
        <ExperienceTimeline experience={data} />
      </section>
    </div>
  );
}
