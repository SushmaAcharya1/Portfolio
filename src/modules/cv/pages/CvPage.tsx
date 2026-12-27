import "./CvPage.css";

export function CvPage() {
  const pdfUrl = `${import.meta.env.BASE_URL}CV_Ssushma_Acharya.pdf`;

  return (
    <div className="page cv-page">
      <section aria-label="Sushma Acharya CV" className="section cv-panel">
        <a className="cv-original-link" href={pdfUrl} rel="noreferrer" target="_blank">
          Open original PDF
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
