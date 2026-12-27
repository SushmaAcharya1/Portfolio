import { useContentValue } from "../../content/index";

export function Footer() {
  const copy = useContentValue("siteCopy");
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="site-footer__identity">
        <p className="site-footer__title">{copy.footer.title}</p>
        <p className="site-footer__tagline">
          Research interests: Computational Social Science, Social Media and Digital Wellbeing, NLP for Human Behaviour Analysis.
        </p>
      </div>
      <p className="site-footer__copyright">
        &copy; {year} {copy.footer.title}. {copy.footer.copyright}
      </p>
    </footer>
  );
}
