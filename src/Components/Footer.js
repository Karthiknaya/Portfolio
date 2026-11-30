import React from "react";
import { socialMediaUrl } from "../Details";

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner page-width">
        <p>© {new Date().getFullYear()} Karthik Nayak <span>· Built with care.</span></p>
        <div><a href={socialMediaUrl.github} target="_blank" rel="noreferrer">GitHub ↗</a><a href={socialMediaUrl.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a><a href={socialMediaUrl.geeksforgeeks} target="_blank" rel="noreferrer">GeeksforGeeks ↗</a></div>
      </div>
    </footer>
  );
}

export default Footer;
