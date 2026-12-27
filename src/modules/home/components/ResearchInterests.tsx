import { useContentValue } from "../../content/index";

export function ResearchInterests() {
  const about = useContentValue("aboutPage");

  return (
    <section className="about-subsection">
      <div className="about-page-heading about-page-heading--center about-page-heading--compact">
        <h2>{about.currentDirectionLabel}</h2>
      </div>
      <div className="about-next-grid">
        {about.researchInterests.map((interest) => (
          <article className="about-next-card" key={interest.title}>
            <div className="about-next-card__copy">
              <h3>{interest.title}</h3>
              <p>{interest.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
