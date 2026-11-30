import React from "react";
import { contactDetails, socialMediaUrl } from "../Details";

function Contact() {
  const { email, phone } = contactDetails;
  return (
    <main className="site-main page-width contact-page">
      <section className="contact-card">
        <p className="eyebrow">LET’S CONNECT</p>
        <h1>Have a good problem<br /><span>to solve?</span></h1>
        <p className="contact-intro">I’m always happy to connect about cloud platforms, DevOps, software engineering, or interesting opportunities.</p>
        <a className="contact-email" href={`mailto:${email}`}>{email}<span aria-hidden="true">↗</span></a>
        <div className="contact-details">
          <a href={`tel:${phone.replace(/\s/g, "")}`}><small>PHONE</small><strong>{phone}</strong></a>
          <a href={socialMediaUrl.linkedin} target="_blank" rel="noreferrer"><small>LINKEDIN</small><strong>Connect with me ↗</strong></a>
        </div>
      </section>
    </main>
  );
}

export default Contact;
