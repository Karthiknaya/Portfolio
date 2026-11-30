import React from "react";
import { Link } from "react-router-dom";
import { accomplishments, contactDetails, personalDetails, projectDetails, skillGroups, socialMediaUrl } from "../Details";

function Home() {
  const featuredProject = projectDetails[0];

  return (
    <main className="site-main">
      <section className="hero-shell page-width">
        <div className="hero-copy">
          <p className="eyebrow"><span className="status-dot" /> AVAILABLE FOR GREAT CONVERSATIONS</p>
          <h1>Hi, I’m <span>Karthik Nayak.</span></h1>
          <p className="hero-role">{personalDetails.role}</p>
          <p className="hero-intro">{personalDetails.tagline} I work at the intersection of cloud infrastructure, developer platforms, and full-stack engineering—making systems easier to ship, scale, and trust.</p>
          <div className="hero-actions">
            <Link className="button button-primary" to="/about">Explore my work <span aria-hidden="true">↗</span></Link>
            <a className="button button-secondary" href={personalDetails.resume} target="_blank" rel="noreferrer">View résumé <span aria-hidden="true">↗</span></a>
          </div>
          <div className="hero-socials" aria-label="Social profiles">
            <a href={socialMediaUrl.linkedin} target="_blank" rel="noreferrer">LinkedIn <span>↗</span></a>
            <a href={socialMediaUrl.github} target="_blank" rel="noreferrer">GitHub <span>↗</span></a>
            <a href={socialMediaUrl.leetcode} target="_blank" rel="noreferrer">LeetCode <span>↗</span></a>
          </div>
        </div>
        <div className="hero-visual">
          <div className="hero-orbit orbit-one" />
          <div className="hero-orbit orbit-two" />
          <img className="hero-avatar" src={personalDetails.img} alt="Portrait of Karthik Nayak" />
          <div className="floating-card floating-card-top"><span className="card-icon">☁</span><span><strong>Cloud + DevOps</strong><small>AWS · Terraform · Kubernetes</small></span></div>
          <div className="floating-card floating-card-bottom"><span className="card-icon card-icon-green">↗</span><span><strong>1.5+ years</strong><small>Building in production</small></span></div>
          <div className="floating-card floating-card-stack"><span className="card-icon card-icon-stack">&lt;/&gt;</span><span><strong>Full-stack</strong><small>React · Node · Express · Spring Boot<br />Next.js · JavaScript · TypeScript</small></span></div>
        </div>
      </section>

      <section className="impact-strip page-width" aria-label="Selected accomplishments">
        {accomplishments.map((item) => (
          <article className="impact-item" key={item.label}>
            <strong>{item.value}</strong><span>{item.label}</span>
          </article>
        ))}
      </section>

      <section className="home-lower page-width">
        <div className="home-section-heading">
          <div><p className="eyebrow">A LITTLE ABOUT MY WORK</p><h2>Engineering for real-world impact.</h2></div>
          <Link className="text-link" to="/about">More about me <span aria-hidden="true">→</span></Link>
        </div>
        <div className="focus-grid">
          <article className="focus-card"><span className="focus-number">01</span><h3>Cloud platforms</h3><p>Reusable AWS infrastructure and Kubernetes foundations, with platform observability and security built in.</p><div className="focus-tags"><span>Terraform</span><span>Terragrunt</span><span>AWS</span><span>EKS</span><span>Lambda</span><span>DynamoDB</span><span>VPC</span><span>IAM</span><span>Kubernetes</span><span>Helm</span><span>Dynatrace</span><span>Wiz</span></div></article>
          <article className="focus-card"><span className="focus-number">02</span><h3>Delivery automation</h3><p>Reusable CI/CD workflows, platform tooling, and security practices that help teams ship reliably.</p><div className="focus-tags"><span>Harness CI/CD</span><span>Python</span><span>Jira automation</span><span>Docker</span><span>JFrog Artifactory</span><span>DevSecOps</span></div></article>
          <article className="focus-card"><span className="focus-number">03</span><h3>Full-stack products</h3><p>Responsive product experiences backed by secure APIs, event-driven services, and reliable data models.</p><div className="focus-tags"><span>Java</span><span>Spring Boot</span><span>Spring Security</span><span>React</span><span>Next.js</span><span>JavaScript</span><span>TypeScript</span><span>Node.js</span><span>Express.js</span><span>REST APIs</span><span>MySQL</span><span>MongoDB</span><span>Apache Kafka</span></div></article>
        </div>
      </section>

      <section className="home-profile page-width" id="about">
        <div className="home-section-heading">
          <div><p className="eyebrow">ABOUT</p><h2>A little about me.</h2></div>
          <Link className="text-link" to="/about">Full profile <span aria-hidden="true">→</span></Link>
        </div>
        <div className="home-about-card">
          <p>{personalDetails.about}</p>
          <div className="home-about-facts">
            <span><strong>Current role</strong>Associate Engineer II</span>
            <span><strong>Focus</strong>Cloud · Platform · Full-stack</span>
            <span><strong>Education</strong>BE E&C · 8.8/10 CGPA</span>
          </div>
        </div>
      </section>

      <section className="home-skills page-width" id="skills">
        <div className="home-section-heading">
          <div><p className="eyebrow">SKILLS & TECHNOLOGIES</p><h2>Tools I use to build.</h2></div>
          <Link className="text-link" to="/technologies">All skills <span aria-hidden="true">→</span></Link>
        </div>
        <div className="home-skill-grid">
          {skillGroups.map(({ category, skills }, index) => (
            <article className="home-skill-card" key={category}>
              <span className="focus-number">0{index + 1}</span>
              <h3>{category}</h3>
              <div className="skill-tags">{skills.map((skill) => <span key={skill}>{skill}</span>)}</div>
            </article>
          ))}
        </div>
      </section>

      <section className="home-contact page-width" id="contact">
        <div className="home-contact-card">
          <div><p className="eyebrow">CONTACT</p><h2>Let’s build something<br /><span>meaningful.</span></h2><p>Have an opportunity, a technical challenge, or just want to connect? I’d be glad to hear from you.</p></div>
          <div className="home-contact-actions">
            <a className="button button-primary" href={`mailto:${contactDetails.email}`}>Email me <span aria-hidden="true">↗</span></a>
            <a className="button button-secondary" href={socialMediaUrl.linkedin} target="_blank" rel="noreferrer">Connect on LinkedIn <span aria-hidden="true">↗</span></a>
            <Link className="text-link" to="/contact">More contact options <span aria-hidden="true">→</span></Link>
          </div>
        </div>
      </section>

      <section className="featured-project page-width">
        <div className="featured-copy"><p className="eyebrow">FEATURED PROJECT</p><h2>{featuredProject.title}</h2><p>{featuredProject.description}</p><Link className="text-link" to="/projects">See all projects <span aria-hidden="true">→</span></Link></div>
        <div className="featured-art"><div className="featured-glow" /><img src={featuredProject.image} alt="Authify project preview" loading="lazy" /></div>
      </section>
    </main>
  );
}

export default Home;
