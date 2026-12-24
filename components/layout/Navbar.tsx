"use client";

import { useState } from "react";
import { ArrowUpRight, Download, Menu, X } from "lucide-react";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <nav className="nav-container container" aria-label="Main navigation">
        <a
          href="#home"
          className="brand"
          aria-label="Coste.Dev home"
          onClick={() => setMenuOpen(false)}
        >
          Coste<span>.</span>Dev
        </a>

        <div className="desktop-nav">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="nav-link">
              {link.label}
            </a>
          ))}
        </div>

        <div className="nav-actions">
          <a
            href="/Coste-Ionut-CV.pdf"
            download="Coste-Ionut-CV.pdf"
            className="nav-cv-link"
          >
            <Download size={15} />
            Download CV
          </a>

          <a href="#contact" className="nav-cta">
            Let&apos;s talk <ArrowUpRight size={15} />
          </a>
        </div>

        <button
          type="button"
          className="mobile-menu-toggle"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>
      </nav>

      {menuOpen && (
        <div className="mobile-nav container" id="mobile-navigation">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="mobile-nav-link"
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
              <ArrowUpRight size={16} />
            </a>
          ))}

          <a
            href="/Coste-Ionut-CV.pdf"
            download="Coste-Ionut-CV.pdf"
            className="nav-cv-link mobile-cv-link"
            onClick={() => setMenuOpen(false)}
          >
            <Download size={16} />
            Download CV
          </a>

          <a
            href="#contact"
            className="button-primary mobile-nav-cta"
            onClick={() => setMenuOpen(false)}
          >
            Let&apos;s talk <ArrowUpRight size={16} />
          </a>
        </div>
      )}
    </header>
  );
}
