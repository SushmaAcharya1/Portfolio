export type ProjectLink = {
  label: string;
  url: string;
};

export type Project = {
  title: string;
  slug: string;
  isPublic?: boolean;
  year: string;
  summary: string;
  description: string;
  status: string;
  stack: string[];
  links: ProjectLink[];
};

