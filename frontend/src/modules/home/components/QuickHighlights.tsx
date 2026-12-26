import type { Experience } from "../../experience/index";
import type { Project } from "../../projects/index";
import type { Publication } from "../../publications/index";

function formatCount(value: number, withPlus = false) {
  return `${String(value).padStart(2, "0")}${withPlus ? "+" : ""}`;
}

export function QuickHighlights({
  experience,
  projects,
  publications,
}: {
  experience: Experience[];
  projects: Project[];
  publications: Publication[];
}) {
  const publicationCount = publications.filter((item) => /peer-reviewed|published/i.test(item.venue)).length || 1;
  const conferenceCount = publications.filter((item) => /conference/i.test(item.venue)).length || 1;
  const stats = [
    {
      label: "Research Publication",
      value: formatCount(publicationCount),
      note: "Published Paper",
    },
    {
      label: "Conference",
      value: formatCount(conferenceCount),
      note: "International Presentation",
    },
    {
      label: "Projects",
      value: formatCount(projects.length, true),
      note: "End-to-End Projects",
    },
    {
      label: "Experience",
      value: `${Math.max(2, Math.floor(experience.length / 2))}+`,
      note: "Years in Tech",
    },
    {
      label: "Current Focus",
      value: "Computational",
      note: "Social Science Research",
      accent: true,
    },
  ];

  return (
    <section className="landing-stats">
      {stats.map((item) => (
        <article className="landing-stat" key={item.label}>
          <div className="landing-stat__copy">
            <p className="landing-stat__label">{item.label}</p>
            <p className={`landing-stat__value ${item.accent ? "landing-stat__value--accent" : ""}`}>{item.value}</p>
            <p className={`landing-stat__note ${item.accent ? "landing-stat__note--accent" : ""}`}>{item.note}</p>
          </div>
        </article>
      ))}
    </section>
  );
}
