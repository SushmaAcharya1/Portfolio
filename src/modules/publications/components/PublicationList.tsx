import type { Publication } from "../domain/publication";
import { PublicationCard } from "./PublicationCard";

export function PublicationList({ publications }: { publications: Publication[] }) {
  return (
    <div className="grid grid--cards publication-grid">
      {publications.map((publication) => (
        <PublicationCard key={publication.title} publication={publication} />
      ))}
    </div>
  );
}

