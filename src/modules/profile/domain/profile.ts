export type SocialLink = {
  label: string;
  url: string;
};

export type Profile = {
  name: string;
  location: string;
  social_links: SocialLink[];
};

