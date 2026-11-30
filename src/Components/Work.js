import React from "react";

function Work({ position, company, location, type, duration, highlights = [] }) {
  return (
    <article className="experience-card">
      <div className="experience-heading">
        <div><p className="experience-company">{company} <span>· {location}</span></p><h3>{position}</h3></div>
        <div className="experience-meta"><span className="employment-type">{type}</span><time>{duration}</time></div>
      </div>
      {highlights.length > 0 && <ul className="experience-highlights">{highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul>}
    </article>
  );
}

export default Work;
