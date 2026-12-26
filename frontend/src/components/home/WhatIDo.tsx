const services = [
  {
    title: "Computational Social Science",
    description: "Using computational methods to study people, behavior, and society.",
  },
  {
    title: "Backend Development",
    description: "Building scalable APIs and robust backend services with Python.",
  },
  {
    title: "AI & Data Analytics",
    description: "Applying machine learning and analytics to solve real-world problems.",
  },
  {
    title: "Research",
    description: "Exploring AI, social media, wellbeing, and disaster prediction.",
  },
];

export function WhatIDo() {
  return (
    <section className="what-i-do" id="what-i-do">
      <div className="what-i-do__heading">
        <h2>What I Do</h2>
        <span aria-hidden="true" className="what-i-do__underline" />
        <p>I combine computer engineering, data, and research to better understand people and society.</p>
      </div>

      <div className="what-i-do__grid">
        {services.map((service) => (
          <article className="what-i-do__card" key={service.title}>
            <div className="what-i-do__card-copy">
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
