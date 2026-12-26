import { Link, NavLink } from "react-router-dom";

import { getProfile } from "../../api/profile";
import { useFetch } from "../../hooks/useFetch";
import { useTheme } from "../../hooks/useTheme";
import { useContentValue } from "../../hooks/useContentValue";
import { navigationLinks } from "../../utils/constants";
import { cn } from "../../utils/helpers";

function getInitials(name?: string) {
  if (!name) {
    return "SA";
  }

  const parts = name.trim().split(/\s+/).filter(Boolean);

  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
  }

  return parts[0].slice(0, 2).toUpperCase();
}

function ThemeIcon({ theme }: { theme: "night" | "sunrise" }) {
  if (theme === "night") {
    return (
      <svg aria-hidden="true" fill="currentColor" height="20" viewBox="0 0 24 24" width="20">
        <path d="M20.4 15.3A8.6 8.6 0 0 1 8.7 3.6a8.7 8.7 0 1 0 11.7 11.7Z" />
      </svg>
    );
  }

  return (
    <svg aria-hidden="true" fill="none" height="20" viewBox="0 0 24 24" width="20">
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.8" />
      <path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" stroke="currentColor" strokeLinecap="round" strokeWidth="1.8" />
    </svg>
  );
}

export function Navbar() {
  const copy = useContentValue("siteCopy");
  const { data: profile } = useFetch(getProfile);
  const { theme, toggleTheme } = useTheme();
  const brandName = profile?.name ?? "Sushma Acharya";
  const brandMeta = copy.navigation.brandMeta.trim() || "Computer Engineer • Researcher";

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link className="brand" to="/">
          <span className="brand__avatar">{getInitials(brandName)}</span>
          <span className="brand__copy">
            <span className="brand__name">{brandName}</span>
            <span className="brand__meta">{brandMeta}</span>
          </span>
        </Link>

        <nav className="nav" aria-label="Primary">
          {navigationLinks.map((link) => (
            <NavLink
              key={link.to}
              end={link.to === "/"}
              className={({ isActive }) => cn("nav__link", isActive && "nav__link--active")}
              to={link.to}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="site-header__actions">
          <Link className="nav-cta" to="/contact">
            <span>Connect</span>
          </Link>
          <button
            aria-label={theme === "night" ? "Switch to light theme" : "Switch to dark theme"}
            className="nav-theme"
            onClick={toggleTheme}
            type="button"
          >
            <ThemeIcon theme={theme} />
          </button>
        </div>
      </div>
    </header>
  );
}
