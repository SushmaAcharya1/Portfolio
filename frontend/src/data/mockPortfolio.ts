import type { Blog } from "../types/blog";
import type { Experience } from "../types/experience";
import type { Profile } from "../types/profile";
import type { Project } from "../types/project";
import type { Publication } from "../types/publication";
import type { SkillCategory } from "../types/skill";

export const mockProfile: Profile = {
  name: "Sushma",
  title: "Computer Engineer and Researcher",
  location: "Kathmandu, Nepal",
  summary:
    "I am a computer engineer with experience across academic research, data analytics, backend development, and applied AI. My current focus is computational social science research, using data and technology to understand people, behavior, and society.",
  email: "hello@sushma.dev",
  availability: "Open to computational social science research and data-focused collaborations.",
  highlights: [
    "Brings research discipline and analytical thinking to questions about people and society.",
    "Connects backend development and data workflows with academic research.",
    "Explores computational methods, digital behavior, and AI-supported work.",
  ],
  social_links: [
    { label: "GitHub", url: "https://github.com/" },
    { label: "LinkedIn", url: "https://linkedin.com/" },
    { label: "Email", url: "mailto:hello@sushma.dev" },
  ],
};

export const mockProjects: Project[] = [
  {
    title: "Kidney Disease Prediction System",
    slug: "kidney-disease-prediction-system",
    year: "2025",
    summary: "A machine learning project focused on predicting chronic kidney disease from structured clinical data.",
    description:
      "This project explored how data preprocessing, feature analysis, and model comparison can support early disease prediction. It strengthened my foundation in data cleaning, evaluation, and interpreting technical results clearly.",
    status: "Academic Project",
    stack: ["Python", "Scikit-learn", "Pandas", "Jupyter", "Machine Learning"],
    featured: true,
    links: [
      { label: "Project Notes", url: "https://example.com/kidney-disease-prediction" },
      { label: "GitHub", url: "https://github.com/example/kidney-disease-prediction" },
    ],
  },
  {
    title: "Drug Prescription Analysis",
    slug: "drug-prescription-analysis",
    year: "2025",
    summary: "A data analytics project studying prescription patterns, trends, and decision support possibilities.",
    description:
      "This work focused on analyzing structured healthcare-related data to identify meaningful patterns, clean inconsistencies, and communicate findings through clear reporting and visual summaries.",
    status: "Data Analytics Study",
    stack: ["Python", "Pandas", "SQL", "Data Visualization", "Analytics"],
    featured: true,
    links: [
      { label: "Case Study", url: "https://example.com/drug-prescription-analysis" },
      { label: "Repository", url: "https://github.com/example/drug-prescription-analysis" },
    ],
  },
  {
    title: "Social Media and Well-being Research",
    slug: "social-media-and-wellbeing-research",
    year: "2024",
    summary: "A research project examining how social media use relates to well-being, behavior, and digital habits.",
    description:
      "This project brought together research design, literature review, data interpretation, and academic writing. It became a key part of my transition story by sharpening how I investigate evidence and communicate structured findings.",
    status: "Published Research",
    stack: ["Research Methods", "Survey Analysis", "Statistics", "Academic Writing"],
    featured: true,
    links: [
      { label: "Research Summary", url: "https://example.com/social-media-wellbeing" },
      { label: "Presentation", url: "https://example.com/social-media-wellbeing-presentation" },
    ],
  },
  {
    title: "Prompt Search Analysis",
    slug: "prompt-search-analysis",
    year: "2026",
    summary: "An exploratory study of how people search, refine, and evaluate prompts in AI-assisted workflows.",
    description:
      "This ongoing inquiry examines how people search, refine, and assess prompts in AI-assisted work, connecting computational methods with human behavior.",
    status: "Ongoing Research",
    stack: ["Prompt Analysis", "Python", "Data Cleaning", "Visualization", "AI"],
    featured: false,
    links: [
      { label: "Research Notes", url: "https://example.com/prompt-search-analysis" },
    ],
  },
  {
    title: "Portfolio Website",
    slug: "portfolio-website",
    year: "2026",
    summary: "A personal portfolio connecting computer engineering, research, data analytics, backend development, and applied AI.",
    description:
      "This site connects my academic background, research work, backend experience, and current focus in computational social science through a structured portfolio.",
    status: "Live Project",
    stack: ["React", "TypeScript", "FastAPI", "CSS", "Vite"],
    featured: false,
    links: [
      { label: "Live Site", url: "https://example.com/portfolio" },
      { label: "Source", url: "https://github.com/example/portfolio-website" },
    ],
  },
];

export const mockPublications: Publication[] = [
  {
    title: "Social Media Use and Well-being Among Students",
    venue: "Peer-reviewed Academic Publication",
    year: "2025",
    abstract:
      "A research paper exploring how social media habits, digital behavior, and well-being intersect in student life, with emphasis on evidence-based interpretation.",
    link: "https://example.com/publication/social-media-wellbeing",
    tags: ["Research", "Well-being", "Social Media"],
  },
  {
    title: "Presenting Digital Well-being Research at an International Conference",
    venue: "International Conference Presentation",
    year: "2025",
    abstract:
      "A conference presentation built from academic research findings, focusing on structured communication, interpretation of results, and practical relevance.",
    link: "https://example.com/publication/conference-presentation",
    tags: ["Conference", "Publication", "Presentation"],
  },
  {
    title: "Prompt Search Analysis for AI-assisted Workflows",
    venue: "Ongoing Independent Research",
    year: "2026",
    abstract:
      "A developing research direction examining prompt search behavior and evaluation habits in AI-supported knowledge work.",
    link: "https://example.com/publication/prompt-search-analysis",
    tags: ["AI", "Research", "Prompt Engineering"],
  },
];

export const mockExperience: Experience[] = [
  {
  {
    role: "Researcher",
    company: "Academic Research Projects",
    period: "2023 - Present",
    summary:
      "Worked on research related to social media, well-being, analytics, and digital behavior, including publication and international presentation.",
    highlights: [
      "Co-authored research and presented findings in an academic setting.",
      "Strengthened skills in analysis, evidence handling, writing, and structured thinking.",
    ],
    technologies: ["Research Methods", "Data Analysis", "Academic Writing", "Visualization"],
  },
  {
    role: "Backend Development Contributor",
    company: "Project-based Work",
    period: "2023 - 2025",
    summary:
      "Built backend logic and data workflows through academic and independent software projects, developing a practical understanding of APIs and databases.",
    highlights: [
      "Implemented service logic and data handling for structured applications.",
      "Learned to view reliability from the system side as well as from the user side.",
    ],
    technologies: ["Python", "FastAPI", "SQL", "Git"],
  },
  {
    role: "Volunteer and Team Contributor",
    company: "Student and Community Initiatives",
    period: "2021 - 2024",
    summary:
      "Contributed to collaborative and volunteer efforts that strengthened communication, coordination, and accountability in group work.",
    highlights: [
      "Supported planning and teamwork across shared responsibilities.",
      "Built patience, clarity, and responsibility that now support my research and collaborative work.",
    ],
    technologies: ["Communication", "Documentation", "Coordination"],
  },
];

export const mockSkills: SkillCategory[] = [
  {
    name: "Programming and Backend",
    description: "Engineering foundations for building data and research workflows.",
    items: [
      { name: "Python", level: 84 },
      { name: "FastAPI", level: 80 },
      { name: "SQL", level: 78 },
      { name: "Git and GitHub", level: 75 },
    ],
  },
  {
    name: "AI, Data, and Research",
    description: "A blend of research discipline, analytics, and curiosity about AI-assisted workflows.",
    items: [
      { name: "Data Analytics", level: 82 },
      { name: "Machine Learning", level: 74 },
      { name: "Research Writing", level: 86 },
      { name: "Data Visualization", level: 72 },
    ],
  },
  {
    name: "Tools and Workflow",
    description: "Practical tools I use for analysis, project work, and research.",
    items: [
      { name: "Jupyter", level: 80 },
      { name: "VS Code", level: 88 },
      { name: "Pandas", level: 82 },
    ],
  },
];

export const mockBlogs: Blog[] = [
  {
    title: "From Engineering to Computational Social Science",
    slug: "engineering-to-computational-social-science",
    excerpt: "How computer engineering, data analytics, and academic research led me to my current focus.",
    content:
      "My path through computer engineering, data analytics, backend development, and academic research has brought me to computational social science. I am interested in how data and technology can help us understand people, behavior, and society.",
    published_at: "2026-06-18",
    reading_time: "5 min read",
    tags: ["Computational Social Science", "Research", "Career"],
  },
  {
    title: "What Research Taught Me About Digital Behavior",
    slug: "research-and-digital-behavior",
    excerpt: "Research has taught me to notice patterns, question assumptions, and interpret evidence in context.",
    content:
      "Studying digital behavior takes more than collecting data. Research questions need context, careful interpretation, and clear communication. My academic work has strengthened these habits and continues to shape the questions I want to explore.",
    published_at: "2026-05-29",
    reading_time: "4 min read",
    tags: ["Research", "Digital Behavior", "Social Science"],
  },
  {
    title: "Backend Data for Social Research",
    slug: "backend-data-social-research",
    excerpt: "Backend experience gives me a useful perspective on how information is structured and moved.",
    content:
      "Working with APIs, databases, and data workflows has given me a practical engineering foundation. I am interested in connecting that foundation with social research, where thoughtful data structures and computational methods can help answer questions about people and society.",
    published_at: "2026-05-06",
    reading_time: "4 min read",
    tags: ["Backend", "Research", "Data"],
  },
  {
    title: "Connecting Engineering, Data, and Research",
    slug: "engineering-data-research",
    excerpt: "A portfolio can show how technical experience and research interests connect over time.",
    content:
      "Computer engineering, data analytics, and academic research each shaped how I approach new questions. My current focus in computational social science brings these interests together to study people, behavior, and technology.",
    published_at: "2026-04-21",
    reading_time: "5 min read",
    tags: ["Portfolio", "Research", "Career"],
  },
];
