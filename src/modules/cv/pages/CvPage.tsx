import "./CvPage.css";

export function CvPage() {
  return (
    <div className="page cv-page">
      <section aria-label="Sushma Acharya CV" className="section cv-panel">
        <div className="cv-viewer-frame">
          <iframe
            className="cv-viewer"
            src={`${import.meta.env.BASE_URL}CV_Ssushma_Acharya.pdf?revision=4#toolbar=1&view=FitH`}
            title="Sushma Acharya CV, two pages"
          />
        </div>
      </section>
    </div>
  );
}
