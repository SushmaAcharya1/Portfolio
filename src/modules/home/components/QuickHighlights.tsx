import type { Project } from "../../projects/index";
import type { Publication } from "../../publications/index";

function formatCount(value: number, withPlus = false) {
  return `${String(value).padStart(2, "0")}${withPlus ? "+" : ""}`;
}

export function QuickHighlights({
  projects,
  publications,
}: {
  projects: Project[];
  publications: Publication[];
}) {
  const publicationCount = publications.filter((item) => /peer-reviewed|published/i.test(item.venue)).length || 1;
  const conferenceCount = publications.filter(
    (item) => item.category === "Presentations" || (item.category === "Published work" && item.venue === "ISACC 2025"),
  ).length || 1;
  const stats = [
    {
      label: "Research Publication",
      value: formatCount(publicationCount),
      note: "First-Author Paper",
    },
    {
      label: "Conference Presentations",
      value: formatCount(conferenceCount),
      note: "ISACC 2025 and ICASECW-24",
    },
    {
      label: "Projects & Work",
      value: formatCount(projects.length),
      note: "From CV and GitHub",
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
