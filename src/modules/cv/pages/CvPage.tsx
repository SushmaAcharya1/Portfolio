import { useEffect, useRef, useState } from "react";

import cvSource from "../data/cv-source.html?raw";
import "./CvPage.css";

export function CvPage() {
  const viewerRef = useRef<HTMLIFrameElement>(null);
  const resizeObserverRef = useRef<ResizeObserver | null>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 640px)");
    const updateViewport = () => setIsMobile(mediaQuery.matches);
    updateViewport();
    mediaQuery.addEventListener("change", updateViewport);

    return () => mediaQuery.removeEventListener("change", updateViewport);
  }, []);

  useEffect(() => {
    return () => {
      resizeObserverRef.current?.disconnect();
    };
  }, []);

  const resizeMobileViewer = () => {
    resizeObserverRef.current?.disconnect();
    resizeObserverRef.current = null;

    if (!isMobile) return;

    const iframe = viewerRef.current;
    const document = iframe?.contentDocument;
    if (!iframe || !document?.documentElement || !document.body) return;

    const updateHeight = () => {
      const contentHeight = Math.max(
        document.documentElement.scrollHeight,
        document.body.scrollHeight,
      );
      iframe.style.height = `${contentHeight}px`;
    };

    if (typeof ResizeObserver === "undefined") {
      updateHeight();
      return;
    }

    const observer = new ResizeObserver(updateHeight);
    observer.observe(document.documentElement);
    observer.observe(document.body);
    resizeObserverRef.current = observer;
    updateHeight();
  };

  return (
    <div className="page cv-page">
      <section aria-label="Sushma Acharya CV" className="section cv-panel">
        {isMobile && (
          <a
            className="cv-original-link"
            href={`${import.meta.env.BASE_URL}CV_Ssushma_Acharya.pdf`}
            rel="noreferrer"
            target="_blank"
          >
            Open original PDF
          </a>
        )}
        <div className="cv-viewer-frame">
          <iframe
            className="cv-viewer"
            onLoad={resizeMobileViewer}
            ref={viewerRef}
            src={isMobile ? undefined : `${import.meta.env.BASE_URL}CV_Ssushma_Acharya.pdf?revision=5#toolbar=1&view=FitH`}
            srcDoc={isMobile ? cvSource : undefined}
            title={isMobile ? "Sushma Acharya CV, mobile layout" : "Sushma Acharya CV, two pages"}
          />
        </div>
      </section>
    </div>
  );
}
