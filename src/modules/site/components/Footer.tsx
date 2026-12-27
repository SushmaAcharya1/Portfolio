import { useContentValue } from "../../content/index";
import { getProfile } from "../../profile/index";
import { FooterSocialIcon } from "./FooterSocialIcon";

export function Footer() {
  const copy = useContentValue("siteCopy");
  const profile = getProfile();
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="site-footer__identity">
        <p className="site-footer__title">{copy.footer.title}</p>
        <nav aria-label="Social links" className="site-footer__social-links">
          {profile.social_links.map((link) => {
            const isEmail = link.url.startsWith("mailto:");

            return (
              <a
                aria-label={link.label}
                className="site-footer__social-link"
                href={link.url}
                key={link.label}
                rel={isEmail ? undefined : "noreferrer"}
                target={isEmail ? undefined : "_blank"}
                title={link.label}
              >
                <FooterSocialIcon label={link.label} />
              </a>
            );
          })}
        </nav>
      </div>
      <p className="site-footer__copyright">
        &copy; {year} {copy.footer.title}. {copy.footer.copyright}
      </p>
    </footer>
  );
}
