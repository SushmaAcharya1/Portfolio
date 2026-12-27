export type AboutPageContent = {
  currentDirectionLabel: string;
  heroParagraphs: string[];
  educationTitle: string;
  educationDescription: string;
  researchInterests: Array<{
    title: string;
    description: string;
  }>;
  educationJourney: Array<{
    year: string;
    stage: string;
    institution: string;
    detail: string;
    outcome: string;
    highlights: string[];
    tone: string;
  }>;
  skillGroups: Array<{
    title: string;
    description: string;
    tone: string;
    items: string[];
  }>;
  lessonTitle: string;
  lessonItems: Array<{
    eyebrow: string;
    title: string;
    description: string;
    tone: string;
  }>;
  nextTitle: string;
  nextSteps: Array<{
    title: string;
    description: string;
    tone: string;
  }>;
};

export type AchievementsContent = {
  title: string;
  description: string;
  filters: string[];
  stats: Array<{ label: string; value: string }>;
  entries: Array<{
    description: string;
    filters: string[];
    tag: string;
    tone: string;
    year: string;
    title: string;
  }>;
  quote: string;
};

export type SiteCopy = {
  navigation: { brandMeta: string };
  home: { heroPill: string };
  journey: {
    eyebrow: string;
    title: string;
    description: string;
    milestones: Array<{ year: string; title: string; detail: string }>;
  };
  pages: {
    projects: { description: string };
    journey: { eyebrow: string; title: string; description: string };
  };
  footer: { title: string; copyright: string };
};

export type SharedContentMap = {
  aboutPage: AboutPageContent;
  achievements: AchievementsContent;
  siteCopy: SiteCopy;
};

export type PortfolioDocument = {
  content: SharedContentMap;
  profile: unknown;
  projects: unknown;
  publications: unknown;
  blogs: unknown;
};
