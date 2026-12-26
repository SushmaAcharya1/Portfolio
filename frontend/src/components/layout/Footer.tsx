import { useContentValue } from "../../hooks/useContentValue";

export function Footer() {
  const copy = useContentValue("siteCopy");
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="site-footer__identity">
        <p className="site-footer__title">{copy.footer.title}</p>
        <p className="site-footer__tagline">
          Technology is more meaningful when it helps us understand people, not just process data.
        </p>
      </div>
      <p className="site-footer__copyright">
        &copy; {year} {copy.footer.title}. {copy.footer.copyright}
      </p>
    </footer>
  );
}
