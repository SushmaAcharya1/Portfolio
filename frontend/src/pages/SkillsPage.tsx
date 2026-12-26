import { getSkills } from "../api/skills";
import { EmptyState } from "../components/common/EmptyState";
import { SkillsPreview } from "../components/home/SkillsPreview";
import { useFetch } from "../hooks/useFetch";

export function SkillsPage() {
  const { data, error } = useFetch(getSkills);

  if (error || !data) {
    return (
      <div className="page">
        <EmptyState title="Could not load skills" message="The skills data could not be loaded." />
      </div>
    );
  }

  return (
    <div className="page">
      <SkillsPreview skills={data} />
    </div>
  );
}
