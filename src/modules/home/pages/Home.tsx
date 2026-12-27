import { getProfile } from "../../profile/index";
import { EmptyState } from "../../../shared/index";
import { AboutJourney } from "../components/AboutJourney";
import { Hero } from "../components/Hero";
import { ResearchInterests } from "../components/ResearchInterests";
import { readSafely } from "../../../shared/index";

export function Home() {
  const profile = readSafely(getProfile);

  if (profile.error || !profile.data) {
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
      <ResearchInterests />
      <div className="landing-about">
        <AboutJourney />
      </div>
    </div>
  );
}
