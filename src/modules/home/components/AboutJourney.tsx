import { useContentValue } from "../../content/index";
import { aboutToneStyle } from "./AboutVisuals";

export function AboutJourney() {
  const about = useContentValue("aboutPage");

  return (
    <section className="about-journey-panel" id="my-journey">
      <div className="about-page-heading about-page-heading--center">
        <h2>{about.educationTitle}</h2>
        <p>{about.educationDescription}</p>
      </div>

      <div className="about-journey-panel__grid">
        {about.educationJourney.map((entry) => (
          <article className="about-journey-card" key={`${entry.year}-${entry.outcome}`} style={aboutToneStyle(entry.tone)}>
            <div className="about-journey-card__header">
              <span className="about-journey-card__year">{entry.year}</span>

            </div>

            <div className="about-journey-card__copy">
              <h3>{entry.outcome}</h3>
              {entry.stage !== entry.outcome && (
                <p className="about-journey-card__stage">{entry.stage}</p>
              )}
              <p className="about-journey-card__institution">{entry.institution}</p>
              <p className="about-journey-card__detail">{entry.detail}</p>
            </div>

            <div className="about-journey-card__badges">
              {entry.highlights.map((highlight) => (
                <span className="about-journey-card__badge" key={highlight}>
                  {highlight}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
