export type SocialLink = {
  label: string;
  url: string;
};

export type Profile = {
  name: string;
  location: string;
  summary: string;
  social_links: SocialLink[];
};

