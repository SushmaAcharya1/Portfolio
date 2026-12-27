import "./CvPage.css";

export function CvPage() {
  const pdfUrl = `${import.meta.env.BASE_URL}CV_Ssushma_Acharya.pdf`;

  return (
    <div className="page cv-page">
      <section aria-label="Sushma Acharya CV" className="section cv-panel">
        <a
          className="cv-download-link"
          download="Sushma_Acharya_CV.pdf"
          href={pdfUrl}
        >
          <svg aria-hidden="true" viewBox="0 0 24 24">
            <path d="M12 3v11m0 0 4-4m-4 4-4-4M5 17v3h14v-3" />
          </svg>
          <span>Download CV (PDF)</span>
        </a>
        <div className="cv-viewer-frame">
          <iframe
            className="cv-viewer cv-viewer--desktop"
            src={`${pdfUrl}?revision=5#toolbar=1&view=FitH`}
            title="Sushma Acharya CV, two pages"
          />
          <div aria-label="CV pages" className="cv-pages" role="group">
            <img
              alt="Sushma Acharya CV, page 1"
              className="cv-page-image"
              src={`${import.meta.env.BASE_URL}CV_page_1.png`}
            />
            <img
              alt="Sushma Acharya CV, page 2"
              className="cv-page-image"
              src={`${import.meta.env.BASE_URL}CV_page_2.png`}
            />
          </div>
        </div>
      </section>
    </div>
  );
}
