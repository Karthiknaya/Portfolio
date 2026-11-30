import React from "react";
import Project from "../Components/Project";
import { projectDetails } from "../Details";

function Projects() {
  return (
    <main className="site-main page-width projects-page">
      <section className="page-intro">
        <p className="eyebrow">THINGS I’VE BUILT</p>
        <h1>Selected <span>projects.</span></h1>
        <p>A mix of product engineering, backend systems, and hands-on experimentation. Each project is an opportunity to make something useful and learn by building.</p>
      </section>
      <section className="project-grid" aria-label="Project portfolio">
        {React.Children.toArray(
          projectDetails.map(
            ({ title, image, date, description, techstack, previewLink, githubLink }) => (
              <Project
                title={title}
                image={image}
                date={date}
                description={description}
                techstack={techstack}
                previewLink={previewLink}
                githubLink={githubLink}
              />
            )
          )
        )}
      </section>
    </main>
  );
}

export default Projects;
