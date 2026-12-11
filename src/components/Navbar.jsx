"use client";

import { useState } from "react";

const primaryLinks = [
  { name: "About", href: "#about" },
  { name: "Selected work", href: "#projects" },
  { name: "Experience", href: "#experience" },
  { name: "Journal", href: "#blog" },
];

const mobileLinks = [
  ...primaryLinks,
  { name: "Services", href: "#services" },
  { name: "Skills", href: "#skills" },
  { name: "Certificates", href: "#certificates" },
  { name: "Kind words", href: "#testimonials" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header id="top" className="site-header">
      <nav className="page-container site-nav" aria-label="Main navigation">
        <a className="wordmark" href="#main-content" aria-label="Esme Vera, home">
          ESME <span>VERA</span>
        </a>

        <div className="desktop-nav">
          {primaryLinks.map((link) => (
            <a key={link.href} href={link.href}>
              {link.name}
            </a>
          ))}
        </div>

        <a className="nav-contact" href="#contact">
          Let’s talk <span aria-hidden="true">↗</span>
        </a>

        <button
          className="mobile-nav-toggle"
          type="button"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
        </button>
      </nav>

      <div
        className="mobile-nav"
        id="mobile-navigation"
        hidden={!menuOpen}
      >
        {mobileLinks.map((link) => (
          <a key={link.href} href={link.href} onClick={closeMenu}>
            {link.name}
          </a>
        ))}
      </div>
    </header>
  );
}
