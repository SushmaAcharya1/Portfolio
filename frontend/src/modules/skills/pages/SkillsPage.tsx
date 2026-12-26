import { getSkills } from "../api/skills";
import { EmptyState } from "../../../shared/index";
import { SkillsOverview } from "../components/SkillsOverview";
import { readSafely } from "../../../shared/index";

export function SkillsPage() {
  const { data, error } = readSafely(getSkills);

  if (error || !data) {
    return (
      <div className="page">
        <EmptyState title="Could not load skills" message="The skills data could not be loaded." />
      </div>
    );
  }

  return (
    <div className="page">
      <SkillsOverview skills={data} />
    </div>
  );
}
