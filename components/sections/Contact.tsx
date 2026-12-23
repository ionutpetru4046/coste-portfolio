
import { ArrowUpRight, MapPin } from "lucide-react";

const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com/ionutpetru4046",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/coste-ionut-petru-7531312bb/",
  },
];

export default function Contact() {
  return (
    <section className="contact-section section-padding" id="contact">
      <div className="container">
        <div className="contact-card">
          <span className="section-eyebrow">
            <span className="eyebrow-line" />
            LET&apos;S CONNECT
          </span>

          <h2>
            Have a project
            <br />
            <span>in mind?</span>
          </h2>

          <p className="contact-description">
            I&apos;m always interested in meaningful projects, new
            opportunities and conversations about building great
            digital products.
          </p>

          <a
            href="https://www.linkedin.com/in/coste-ionut-petru-7531312bb/"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary contact-cta"
          >
            Get in touch
            <ArrowUpRight size={18} />
          </a>

          <div className="contact-bottom">
            <div className="contact-location">
              <MapPin size={16} />
              <span>Dublin, Ireland</span>
            </div>

            <div className="contact-socials">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {social.label}
                  <ArrowUpRight size={14} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
