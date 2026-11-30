import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import { socialMediaUrl } from "../Details";

const links = [
  ["Home", "/"],
  ["About", "/about"],
  ["Skills", "/technologies"],
  ["Projects", "/projects"],
  ["Contact", "/contact"],
];

function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const closeMenu = () => setIsOpen(false);

  return (
    <header className="site-header">
      <div className="header-inner page-width">
        <NavLink className="brand" to="/" onClick={closeMenu} aria-label="Karthik Nayak home"><img className="brand-mark" src="/karthik-portrait.jpg" alt="" /><span>KARTHIK NAYAK<small>SOFTWARE · CLOUD · DEVOPS</small></span></NavLink>
        <button className="menu-toggle" type="button" aria-label={isOpen ? "Close menu" : "Open menu"} aria-expanded={isOpen} onClick={() => setIsOpen((open) => !open)}><span /><span /></button>
        <nav className={`site-nav${isOpen ? " is-open" : ""}`} aria-label="Main navigation">
          {links.map(([label, path]) => <NavLink key={path} to={path} end={path === "/"} onClick={closeMenu}>{label}</NavLink>)}
          <a className="nav-social" href={socialMediaUrl.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
        </nav>
      </div>
    </header>
  );
}

export default Header;
