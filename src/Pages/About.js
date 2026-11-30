import React from "react";
import Work from "../Components/Work";
import { accomplishments, personalDetails, workDetails, eduDetails } from "../Details";

function About() {
  return (
    <main className="site-main page-width about-page">
      <section className="page-intro">
        <p className="eyebrow">PROFILE</p>
        <h1>About <span>me.</span></h1>
        <p>{personalDetails.about}</p>
      </section>
      <section className="content-section">
        <div className="section-title"><p className="eyebrow">WHERE I’VE MADE AN IMPACT</p><h2>Experience</h2></div>
        {React.Children.toArray(
          workDetails.map(({ Position, Company, Location, Type, Duration, highlights }) => (
            <Work
              position={Position}
              company={Company}
              location={Location}
              type={Type}
              duration={Duration}
              highlights={highlights}
            />
          ))
        )}
      </section>
      <div className="about-bottom-grid">
      <section className="content-section">
        <div className="section-title"><p className="eyebrow">LEARNING</p><h2>Education</h2></div>
        {React.Children.toArray(
          eduDetails.map(({ Position, Company, Location, Type, Duration }) => (
            <Work
              position={Position}
              company={Company}
              location={Location}
              type={Type}
              duration={Duration}
            />
          ))
        )}
      </section>
      <section className="content-section accomplishments-section">
        <div className="section-title"><p className="eyebrow">OUTSIDE THE DAY JOB</p><h2>Highlights</h2></div>
        <ul className="accomplishment-list">
          {accomplishments.map(({ value, label, detail }) => <li key={label}><strong>{value}</strong><span><b>{label}</b><small>{detail}</small></span></li>)}
        </ul>
      </section>
      </div>
    </main>
  );
}

export default About;
