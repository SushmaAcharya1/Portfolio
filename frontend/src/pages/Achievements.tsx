import { useEffect, useState } from "react";

import { useContentValue } from "../hooks/useContentValue";

export function Achievements() {
  const achievements = useContentValue("achievements");
  const defaultFilter = achievements.filters[0] ?? "All Achievements";
  const [activeFilter, setActiveFilter] = useState(defaultFilter);
  const filtersKey = achievements.filters.join("::");

  useEffect(() => {
    setActiveFilter((current) => (achievements.filters.includes(current) ? current : defaultFilter));
  }, [defaultFilter, filtersKey]);

  const visibleEntries =
    activeFilter === defaultFilter
      ? achievements.entries
      : achievements.entries.filter((entry) => entry.filters.includes(activeFilter));
  const columnCount = Math.min(Math.max(visibleEntries.length, 1), 3);

  return (
    <div className="page">
      <section className="section achievements-section">
        <div className="achievements-layout">
          <div className="achievements-hero">
            <div className="achievements-intro">
              <h1>{achievements.title}</h1>
              <p>{achievements.description}</p>
            </div>

            <div className="achievements-stats">
              {achievements.stats.map((stat) => (
                <article className="achievements-stat" key={stat.label}>
                  <strong className="achievements-stat__value">{stat.value}</strong>
                  <span className="achievements-stat__label">{stat.label}</span>
                </article>
              ))}
            </div>
          </div>

          <div aria-label="Achievement filters" className="achievements-filters" role="toolbar">
            {achievements.filters.map((filter) => (
              <button
                aria-pressed={activeFilter === filter}
                className={`achievements-filter${activeFilter === filter ? " achievements-filter--active" : ""}`}
                key={filter}
                onClick={() => setActiveFilter(filter)}
                type="button"
              >
                {filter}
              </button>
            ))}
          </div>

          <div className="achievements-grid-wrap">
            <div className="achievements-grid" style={{ gridTemplateColumns: `repeat(${columnCount}, minmax(0, 1fr))` }}>
              {visibleEntries.map((entry, index) => (
                <article
                  className={`achievement-card achievement-card--${entry.tone} achievement-card--col-${(index % columnCount) + 1}`}
                  key={`${entry.year}-${entry.title}`}
                >
                  <div className="achievement-card__content">
                    <span className="achievement-card__year">{entry.year}</span>
                    <h3>{entry.title}</h3>
                    <p>{entry.description}</p>
                    <span className="achievement-card__tag">{entry.tag}</span>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <blockquote className="achievements-quote">
            <span className="achievements-quote__mark">“</span>
            <p>{achievements.quote}</p>

            <div aria-hidden="true" className="achievements-quote__art">
              <span className="achievements-quote__mountain achievements-quote__mountain--back" />
              <span className="achievements-quote__mountain achievements-quote__mountain--mid" />
              <span className="achievements-quote__mountain achievements-quote__mountain--front" />
              <span className="achievements-quote__trail" />
              <span className="achievements-quote__flag-pole" />
              <span className="achievements-quote__flag" />
            </div>
          </blockquote>
        </div>
      </section>
    </div>
  );
}
