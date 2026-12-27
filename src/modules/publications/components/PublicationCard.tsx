import type { Publication } from "../domain/publication";
import { Badge } from "../../../shared/index";
import { Card } from "../../../shared/index";

export function PublicationCard({ publication }: { publication: Publication }) {
  return (
    <Card className="publication-card">
      <div className="project-card__meta">
        <Badge>{publication.year}</Badge>
        <span className="publication-card__venue">{publication.venue}</span>
      </div>
      <h3>{publication.title}</h3>
      <p className="publication-card__abstract">{publication.abstract}</p>
      <p className="publication-card__keywords">{publication.tags.join(" • ")}</p>
      {publication.link ? (
        <a className="text-link" href={publication.link} target="_blank" rel="noreferrer">
          Read publication
        </a>
      ) : null}
    </Card>
  );
}

