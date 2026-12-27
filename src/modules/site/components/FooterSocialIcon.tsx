export function FooterSocialIcon({ label }: { label: string }) {
  if (label.startsWith("ORCID")) {
    return (
      <svg aria-hidden="true" className="site-footer__social-icon" viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="11" fill="currentColor" />
        <text
          fill="var(--bg)"
          fontFamily="Times New Roman, Times, serif"
          fontSize="10"
          fontWeight="700"
          textAnchor="middle"
          x="12"
          y="15.5"
        >
          iD
        </text>
      </svg>
    );
  }

  if (label === "LinkedIn") {
    return (
      <svg aria-hidden="true" className="site-footer__social-icon" viewBox="0 0 24 24">
        <rect fill="currentColor" height="24" rx="3" width="24" />
        <path
          d="M6.2 9h2.7v9H6.2V9Zm1.35-1.2a1.55 1.55 0 1 1 0-3.1 1.55 1.55 0 0 1 0 3.1ZM10.2 9h2.6v1.23h.04c.36-.68 1.25-1.4 2.58-1.4 2.76 0 3.27 1.82 3.27 4.18V18h-2.7v-4.42c0-1.05-.02-2.4-1.47-2.4-1.47 0-1.7 1.15-1.7 2.32V18h-2.7V9Z"
          fill="var(--bg)"
        />
      </svg>
    );
  }

  if (label === "Google Scholar") {
    return (
      <svg aria-hidden="true" className="site-footer__social-icon" viewBox="0 0 24 24">
        <path d="M12 3 1.5 8.5 12 14l8.2-4.3v5.1h1.8V8.5L12 3Z" fill="currentColor" />
        <path d="M5 12.2v4.2c0 1.6 3.1 3.4 7 3.4s7-1.8 7-3.4v-4.2l-7 3.7-7-3.7Z" fill="currentColor" />
      </svg>
    );
  }

  if (label === "Gmail") {
    return (
      <svg aria-hidden="true" className="site-footer__social-icon" fill="none" viewBox="0 0 24 24">
        <path
          d="M3.5 19V6.2c0-.9 1-1.4 1.7-.8L12 11l6.8-5.6c.7-.6 1.7-.1 1.7.8V19M3.8 6l8.2 6.7L20.2 6"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2.5"
        />
      </svg>
    );
  }

  return (
    <svg aria-hidden="true" className="site-footer__social-icon" viewBox="0 0 24 24">
      <path
        d="M12 2.25a9.75 9.75 0 0 0-3.08 19c.49.09.67-.21.67-.47v-1.82c-2.73.59-3.3-1.16-3.3-1.16-.45-1.15-1.1-1.46-1.1-1.46-.9-.61.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.89 1.53 2.33 1.09 2.9.83.09-.65.35-1.09.63-1.34-2.18-.25-4.47-1.09-4.47-4.85 0-1.07.38-1.95 1.02-2.64-.1-.25-.44-1.25.1-2.6 0 0 .83-.27 2.68 1.01a9.3 9.3 0 0 1 4.88 0c1.85-1.28 2.68-1.01 2.68-1.01.53 1.35.2 2.35.1 2.6.63.69 1.02 1.57 1.02 2.64 0 3.77-2.29 4.6-4.48 4.84.36.31.67.91.67 1.84v2.72c0 .26.18.57.68.47A9.75 9.75 0 0 0 12 2.25Z"
        fill="currentColor"
      />
    </svg>
  );
}
