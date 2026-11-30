import React from "react";
import { skillGroups } from "../Details";

function Technologies() {
  return (
    <main className="site-main page-width skills-page">
      <section className="page-intro">
        <p className="eyebrow">MY TOOLKIT</p>
        <h1>Technical <span>skills.</span></h1>
        <p>A practical toolkit for shipping software and operating dependable cloud platforms—from infrastructure as code to user-facing products.</p>
      </section>
      <section className="skill-grid" aria-label="Technical skills">
        {skillGroups.map(({ category, skills }, index) => (
          <article className="skill-card" key={category}>
            <span className="focus-number">0{index + 1}</span>
            <h2>{category}</h2>
            <div className="skill-tags">{skills.map((skill) => <span key={skill}>{skill}</span>)}</div>
          </article>
        ))}
      </section>
    </main>
  );
}

export default Technologies;
