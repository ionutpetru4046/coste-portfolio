import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Code2, ExternalLink } from "lucide-react";

const projects = [
  {
    number: "01",
    name: "Invyra",
    category: "SAAS PRODUCT",
    description:
      "An invoicing platform built to simplify client management, professional invoice creation and automated payment reminders. Designed with a focus on reliable data handling and a streamlined business workflow.",
    image: "/images/Invyra.png",
    imageAlt: "Invyra invoicing platform dashboard",
    imageCaption: "INVOICING PLATFORM",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Supabase",
      "PostgreSQL",
      "Zustand",
      "Zod",
      "React PDF",
    ],
    status: "In development",
    featured: true,
    caseStudyHref: "/projects/invyra",
    href: null,
    linkLabel: "Currently in development",
  },
  {
    number: "02",
    name: "Expert Automotive",
    category: "FULL-STACK WEB APPLICATION",
    description:
      "A full-stack automotive service platform featuring responsive service pages, customer authentication, online booking and protected admin management.",
    image: "/images/expert-automotive.png",
    imageAlt: "Expert Automotive website homepage",
    imageCaption: "AUTOMOTIVE SERVICE & BOOKING PLATFORM",
    technologies: [
      "React",
      "JavaScript",
      "Vite",
      "Node.js",
      "Express",
      "MongoDB",
      "JWT",
      "Mongoose",
    ],
    status: "Live website",
    featured: false,
    caseStudyHref: "/projects/expert-automotive",
    href: "https://mechanic-website-tau.vercel.app/",
    linkLabel: "Visit live website",
  },
  {
    number: "03",
    name: "Josh's Turkish Barbers",
    category: "BUSINESS WEBSITE",
    description:
      "A modern barbershop website combining service presentation, responsive design and an appointment request workflow. Booking requests are reviewed and manually confirmed by the business.",
    image: "/images/Barber.png",
    imageAlt: "Josh's Turkish Barbers website homepage",
    imageCaption: "BARBERSHOP WEBSITE & BOOKING",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
      "AOS",
    ],
    status: "Live website",
    featured: false,
    caseStudyHref: "/projects/josh-turkish-barbers",
    href: "https://barbershop-website-chi.vercel.app/",
    linkLabel: "Visit live website",
  },
];

export default function Projects() {
  return (
    <section className="projects-section section" id="work">
      <div className="container">
        <div className="projects-heading">
          <div>
            <span className="eyebrow">Selected work</span>
            <h2 className="section-heading">
              Building things that
              <br />
              <span className="text-gradient">make a difference.</span>
            </h2>
          </div>

          <p className="section-description">
            A selection of products and digital experiences I&apos;ve worked on,
            combining thoughtful design with practical engineering.
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project) => (
            <article
              key={project.number}
              className={`project-card ${
                project.featured ? "project-card-featured" : ""
              }`}
            >
              <div className="project-card-top">
                <span className="project-number">{project.number}</span>

                <span className="project-category">{project.category}</span>

                <span className="project-status">
                  <span />
                  {project.status}
                </span>
              </div>

              <div className="project-image">
                <Image
                  src={project.image}
                  alt={project.imageAlt}
                  fill
                  sizes={
                    project.featured
                      ? "(max-width: 768px) 100vw, 1100px"
                      : "(max-width: 768px) 100vw, 50vw"
                  }
                  priority={project.featured}
                  unoptimized
                  className="project-image-element"
                />

                <span className="project-image-caption">
                  {project.imageCaption}
                </span>
              </div>

              <div className="project-info">
                <div className="project-title-row">
                  <h3>{project.name}</h3>
                </div>

                <p>{project.description}</p>

                <div className="project-technologies">
                  {project.technologies.map((technology) => (
                    <span key={technology}>{technology}</span>
                  ))}
                </div>

                <div className="project-action">
                  {project.caseStudyHref ? (
                    <Link href={project.caseStudyHref} className="project-link">
                      View case study
                      <ArrowUpRight size={17} />
                    </Link>
                  ) : project.href ? (
                    <a
                      href={project.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-link"
                    >
                      {project.linkLabel}
                      <ArrowUpRight size={17} />
                    </a>
                  ) : (
                    <span className="project-link project-link-disabled">
                      {project.linkLabel}
                      <Code2 size={16} />
                    </span>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="projects-footer">
          <ExternalLink size={16} />
          <span>Explore the projects and discover how they are built.</span>
        </div>
      </div>
    </section>
  );
}
