import { getExperience } from "../../experience/index";
import { getProjects } from "../../projects/index";
import { getProfile } from "../../profile/index";
import { getPublications } from "../../publications/index";
import { EmptyState } from "../../../shared/index";
import { AboutCapabilities } from "../components/AboutCapabilities";
import { AboutJourney } from "../components/AboutJourney";
import { AboutLessons } from "../components/AboutLessons";
import { AboutNext } from "../components/AboutNext";
import { Hero } from "../components/Hero";
import { QuickHighlights } from "../components/QuickHighlights";
import { readSafely } from "../../../shared/index";

export function Home() {
  const profile = readSafely(getProfile);
  const projects = readSafely(getProjects);
  const publications = readSafely(getPublications);
  const experience = readSafely(getExperience);

  if (profile.error || projects.error || publications.error || experience.error || !profile.data || !projects.data || !publications.data || !experience.data) {
    return (
      <div className="page">
        <EmptyState
          title="Could not load portfolio"
          message="The portfolio content could not be loaded right now."
        />
      </div>
    );
  }

  return (
    <div className="page landing-page">
      <Hero profile={profile.data} />
      <QuickHighlights experience={experience.data} projects={projects.data} publications={publications.data} />
      <div className="landing-about">
        <AboutJourney />
        <AboutLessons />
        <AboutCapabilities />
        <AboutNext />
      </div>
    </div>
  );
}
