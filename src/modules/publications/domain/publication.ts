export type PublicationCategory = "Published work" | "Presentations" | "Evolving research interests";

export type Publication = {
  category: PublicationCategory;
  title: string;
  venue: string;
  year: string;
  abstract: string;
  link: string;
  tags: string[];
};

