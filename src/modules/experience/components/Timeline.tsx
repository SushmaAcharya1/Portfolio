import type { Experience } from "../domain/experience";
import { Badge } from "../../../shared/index";

export function ExperienceTimeline({ experience }: { experience: Experience[] }) {
  return (
    <div className="experience-journey">
      {experience.map((item, index) => (
        <article className="experience-journey__step" key={`${item.company}-${item.role}`}>
          <div className="experience-journey__label">
            <span className="experience-journey__count">{String(index + 1).padStart(2, "0")}</span>
            <h3>{item.role}</h3>
            <p className="experience-journey__period">{item.period}</p>
          </div>

          <div className="experience-journey__card">
            <p className="experience-journey__company">{item.company}</p>
            <p className="experience-journey__summary">{item.summary}</p>

            <ul className="experience-journey__highlights">
              {item.highlights.map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </ul>

            <div className="badge-row">
              {item.technologies.map((technology) => (
                <Badge key={technology}>{technology}</Badge>
              ))}
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
