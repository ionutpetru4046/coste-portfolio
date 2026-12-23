import { ArrowUpRight } from "lucide-react";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-content">
          <a href="#home" className="footer-logo">
            Coste<span>.</span>Dev
          </a>

          <p>Designed & built with purpose.</p>

          <div className="footer-links">
            <a
              href="https://github.com/ionutpetru4046"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
              <ArrowUpRight size={14} />
            </a>

            <a
              href="https://www.linkedin.com/in/coste-ionut-petru-7531312bb/"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
              <ArrowUpRight size={14} />
            </a>

            <a href="#home" aria-label="Back to top">
              Top
              <ArrowUpRight size={14} />
            </a>
          </div>
        </div>

        <div className="footer-copyright">
          © 2026 Coste.Dev. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
