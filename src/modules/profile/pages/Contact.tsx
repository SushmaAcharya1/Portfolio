import { getProfile } from "../api/profile";
import { ContactForm } from "../components/ContactForm";
import { SocialLinks } from "../components/SocialLinks";
import { EmptyState } from "../../../shared/index";
import { SectionTitle } from "../../../shared/index";
import { useContentValue } from "../../content/index";
import { readSafely } from "../../../shared/index";

export function Contact() {
  const { data: profile, error } = readSafely(getProfile);
  const copy = useContentValue("siteCopy");

  if (error || !profile) {
    return (
      <div className="page">
        <EmptyState title="Could not load contact info" message="The contact details could not be loaded." />
      </div>
    );
  }

  return (
    <div className="page">
      <section className="section contact-layout">
        <div>
          <SectionTitle
            eyebrow={copy.pages.contact.eyebrow}
            title={copy.pages.contact.title}
            description={copy.pages.contact.description}
          />
          <p>{profile.email}</p>
          <SocialLinks links={profile.social_links} />
        </div>
        <ContactForm email={profile.email} />
      </section>
    </div>
  );
}
