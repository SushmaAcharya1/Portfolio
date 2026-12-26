import { useState } from "react";
import { Link } from "react-router-dom";

import { useContentValue } from "../../hooks/useContentValue";
import type { Profile } from "../../types/profile";

function SocialIcon({ label }: { label: string }) {
  if (label.startsWith("ORCID")) {
    return (
      <svg aria-hidden="true" className="landing-hero__social-icon" viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="11" fill="#A6CE39" />
        <text fill="#fff" fontFamily="Arial, sans-serif" fontSize="10" fontWeight="700" textAnchor="middle" x="12" y="15.5">iD</text>
      </svg>
    );
  }

  if (label === "LinkedIn") {
    return (
      <svg aria-hidden="true" className="landing-hero__social-icon" viewBox="0 0 24 24">
        <rect fill="#0A66C2" height="24" rx="3" width="24" />
        <path fill="#fff" d="M6.2 9h2.7v9H6.2V9Zm1.35-1.2a1.55 1.55 0 1 1 0-3.1 1.55 1.55 0 0 1 0 3.1ZM10.2 9h2.6v1.23h.04c.36-.68 1.25-1.4 2.58-1.4 2.76 0 3.27 1.82 3.27 4.18V18h-2.7v-4.42c0-1.05-.02-2.4-1.47-2.4-1.47 0-1.7 1.15-1.7 2.32V18h-2.7V9Z" />
      </svg>
    );
  }

  if (label === "Google Scholar") {
    return (
      <svg aria-hidden="true" className="landing-hero__social-icon" viewBox="0 0 24 24">
        <path fill="#4285F4" d="M12 3 1.5 8.5 12 14l8.2-4.3v5.1h1.8V8.5L12 3Z" />
        <path fill="#34A853" d="M5 12.2v4.2c0 1.6 3.1 3.4 7 3.4s7-1.8 7-3.4v-4.2l-7 3.7-7-3.7Z" />
        <path fill="#FBBC04" d="M12 15.9v3.9c3.9 0 7-1.8 7-3.4v-4.2l-7 3.7Z" />
      </svg>
    );
  }

  if (label === "Gmail") {
    return (
      <svg aria-hidden="true" className="landing-hero__social-icon" fill="none" viewBox="0 0 24 24">
        <path d="M3.5 19V6.2c0-.9 1-1.4 1.7-.8L12 11l6.8-5.6c.7-.6 1.7-.1 1.7.8V19" stroke="#4285F4" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" />
        <path d="m3.8 6 8.2 6.7L20.2 6" stroke="#EA4335" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" />
        <path d="M3.5 15.2V19" stroke="#34A853" strokeLinecap="round" strokeWidth="3" />
        <path d="M20.5 15.2V19" stroke="#FBBC04" strokeLinecap="round" strokeWidth="3" />
      </svg>
    );
  }

  return (
    <svg aria-hidden="true" className="landing-hero__social-icon" fill="#181717" viewBox="0 0 24 24">
      <path d="M12 2.25a9.75 9.75 0 0 0-3.08 19c.49.09.67-.21.67-.47v-1.82c-2.73.59-3.3-1.16-3.3-1.16-.45-1.15-1.1-1.46-1.1-1.46-.9-.61.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.89 1.53 2.33 1.09 2.9.83.09-.65.35-1.09.63-1.34-2.18-.25-4.47-1.09-4.47-4.85 0-1.07.38-1.95 1.02-2.64-.1-.25-.44-1.25.1-2.6 0 0 .83-.27 2.68 1.01a9.3 9.3 0 0 1 4.88 0c1.85-1.28 2.68-1.01 2.68-1.01.53 1.35.2 2.35.1 2.6.63.69 1.02 1.57 1.02 2.64 0 3.77-2.29 4.6-4.48 4.84.36.31.67.91.67 1.84v2.72c0 .26.18.57.68.47A9.75 9.75 0 0 0 12 2.25Z" />
    </svg>
  );
}

export function Hero({ profile }: { profile: Profile }) {
  const copy = useContentValue("siteCopy");
  const about = useContentValue("aboutPage");
  const [showImageFallback, setShowImageFallback] = useState(false);
  const heroPill = copy.home.heroPill.trim() || "Open to collaborations";
  const linkedInLink = profile.social_links.find((link) => link.label.toLowerCase().includes("linkedin"))?.url;
  const hasLinkedInProfile = /linkedin\.com\/(?:in|pub)\//i.test(linkedInLink ?? "");
  const socialLinks = [
    { label: "GitHub", url: "https://github.com/Sushmaac777/" },
    {
      label: "ORCID 0009-0008-2691-101X",
      url: "https://orcid.org/my-orcid?orcid=0009-0008-2691-101X",
    },
    ...(hasLinkedInProfile && linkedInLink ? [{ label: "LinkedIn", url: linkedInLink }] : []),
    {
      label: "Google Scholar",
      url: "https://scholar.google.com/citations?hl=en&user=qXZWyCEAAAAJ&view_op=list_works&gmla=AD5itAp8QlTuMBb-71uNze_YfkfZ8aDT59i_up-ptpm5PqwbeJMIrxZfEuw10-mnvO_qgA56Fx4M42M2EliVw-y2",
    },
    { label: "Gmail", url: "mailto:sushma.acharya5858@gmail.com" },
  ];

  return (
    <section className="landing-hero">
      <div className="landing-hero__copy">
        <h1 className="landing-hero__title">
          <span className="landing-hero__title-line">
            Hi, I&apos;m <span className="landing-hero__title-accent">{profile.name}.</span>
          </span>
        </h1>

        <div className="landing-hero__story">
          <div className="landing-hero__story-heading">
            <h2 className="landing-hero__story-title">
              {about.heroTitleLead} {about.heroTitleAccent}
            </h2>
          </div>

          <p className="landing-hero__summary">{profile.summary}</p>

          <div className="landing-hero__story-copy">
            <p>{about.heroParagraphs.join(" ")}</p>
          </div>

          <div className="landing-hero__story-actions">
            <Link className="landing-hero__secondary" to="/journey">
              Explore My Journey <span aria-hidden="true">→</span>
            </Link>
            <Link className="landing-hero__secondary" to="/research">
              Research <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </div>

      <div className="landing-hero__visual">
        <div className="landing-hero__portrait-shell">
          {!showImageFallback ? (
            <img
              alt={`${profile.name} portrait`}
              className="landing-hero__portrait-image"
              onError={() => setShowImageFallback(true)}
              src={`${import.meta.env.BASE_URL}profile-photo.png`}
            />
          ) : null}
          {showImageFallback ? (
            <div className="landing-hero__portrait-placeholder">
              <span>Add your photo here</span>
              <small>/public/profile-photo.png</small>
            </div>
          ) : null}
        </div>

        <nav aria-label="Social and contact links" className="landing-hero__social-links">
          {socialLinks.map((link) => {
            const isEmail = link.url.startsWith("mailto:");

            return (
              <a
                href={link.url}
                key={link.label}
                rel={isEmail ? undefined : "noreferrer"}
                target={isEmail ? undefined : "_blank"}
              >
                <SocialIcon label={link.label} />
                <span>{link.label}</span>
              </a>
            );
          })}
        </nav>

        <div className="landing-hero__visual-caption">
          <span>{heroPill}</span>
          {profile.location ? <span>{profile.location}</span> : null}
        </div>
      </div>
    </section>
  );
}
