import { getProfile } from "../api/profile";
import { ContactForm } from "../components/contact/ContactForm";
import { SocialLinks } from "../components/contact/SocialLinks";
import { EmptyState } from "../components/common/EmptyState";
import { SectionTitle } from "../components/common/SectionTitle";
import { useContentValue } from "../hooks/useContentValue";
import { useFetch } from "../hooks/useFetch";

export function Contact() {
  const { data: profile, error } = useFetch(getProfile);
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
