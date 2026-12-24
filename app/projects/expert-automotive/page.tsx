import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowLeft,
  ArrowUpRight,
  CalendarDays,
  CheckCircle2,
  Code2,
  Database,
  KeyRound,
  Layers3,
  Mail,
  ShieldCheck,
  Users,
  Wrench,
} from "lucide-react";
import styles from "./page.module.css";

const capabilities = [
  {
    icon: Wrench,
    title: "Service discovery",
    description:
      "Present automotive services through dedicated pages, helping customers explore maintenance and repair options before making a booking.",
  },
  {
    icon: CalendarDays,
    title: "Online booking",
    description:
      "Customers can select a service, date and time, submit booking requests and manage their own appointments through an authenticated account.",
  },
  {
    icon: Users,
    title: "Customer accounts",
    description:
      "Registration, login and profile management provide customers with an individual account and access to their booking history.",
  },
  {
    icon: ShieldCheck,
    title: "Admin dashboard",
    description:
      "Administrators can review bookings, search and filter records, and update appointment statuses through protected management routes.",
  },
];

const engineeringHighlights = [
  {
    icon: KeyRound,
    title: "Authentication",
    description:
      "JWT-based authentication protects API endpoints. Passwords are hashed with bcrypt before being stored, and authenticated requests are verified by backend middleware.",
  },
  {
    icon: ShieldCheck,
    title: "Role-based authorisation",
    description:
      "Separate user and admin permissions control access to management operations. Admin booking endpoints enforce authorisation on the backend, not only in the frontend.",
  },
  {
    icon: Database,
    title: "Booking ownership",
    description:
      "Customers can access and modify their own bookings. Backend routes verify booking ownership before allowing updates or deletion.",
  },
  {
    icon: Code2,
    title: "Frontend and API separation",
    description:
      "React components communicate with the Express API through a shared Axios client. Application routes, authentication state and backend responsibilities remain separated.",
  },
];

const technologies = [
  "React",
  "JavaScript",
  "Vite",
  "React Router",
  "Axios",
  "Node.js",
  "Express",
  "MongoDB",
  "Mongoose",
  "JWT",
  "bcrypt",
  "CSS",
];

export default function ExpertAutomotiveCaseStudy() {
  return (
    <main className={styles.page}>
      <div className={styles.container}>
        <nav className={styles.topbar} aria-label="Case study navigation">
          <Link href="/#work" className={styles.backLink}>
            <ArrowLeft size={16} />
            Back to portfolio
          </Link>
          <span className={styles.projectLabel}>
            PROJECT CASE STUDY / 02
          </span>
        </nav>

        <section className={styles.hero}>
          <div className={styles.heroContent}>
            <span className={styles.eyebrow}>
              FULL STACK WEB APPLICATION · LIVE WEBSITE
            </span>

            <h1>
              Expert
              <br />
              Automotive<span>.</span>
            </h1>

            <p className={styles.heroSubtitle}>
              A full-stack automotive service platform combining a responsive
              customer experience, online booking workflows and protected
              administration tools.
            </p>

            <div className={styles.heroActions}>
              <a href="#overview" className={styles.primaryButton}>
                Explore the project
                <ArrowDown size={16} />
              </a>
              <a
                href="https://mechanic-website-tau.vercel.app/"
                target="_blank"
                rel="noreferrer"
                className={styles.secondaryButton}
              >
                Visit live website
                <ArrowUpRight size={16} />
              </a>
              <a
                href="https://github.com/ionutpetru4046/Mechanic-Website"
                target="_blank"
                rel="noreferrer"
                className={styles.textButton}
              >
                View source code
                <Code2 size={16} />
              </a>
            </div>

            <div className={styles.projectMeta}>
              <div>
                <span>PROJECT TYPE</span>
                <strong>Full-stack web application</strong>
              </div>
              <div>
                <span>ROLE</span>
                <strong>Full Stack Developer</strong>
              </div>
              <div>
                <span>STATUS</span>
                <strong className={styles.status}>
                  <i />
                  Live website
                </strong>
              </div>
            </div>
          </div>

          <div className={styles.heroVisual}>
            <div className={styles.imageFrame}>
              <Image
                src="/images/expert-automotive.png"
                alt="Expert Automotive website homepage"
                fill
                priority
                unoptimized
                sizes="(max-width: 900px) 100vw, 55vw"
                className={styles.heroImage}
              />
            </div>
            <span className={styles.imageCaption}>
              AUTOMOTIVE SERVICE & BOOKING PLATFORM
            </span>
          </div>
        </section>

        <section className={styles.section} id="overview">
          <div className={styles.sectionIntro}>
            <span className={styles.eyebrow}>01 / OVERVIEW</span>
            <h2>
              More than a business website.
              <span> A connected customer experience.</span>
            </h2>
          </div>

          <div className={styles.overviewGrid}>
            <div>
              <h3>The idea</h3>
              <p>
                Expert Automotive is a website for an automotive garage in
                Dublin. It brings service information, customer communication
                and appointment booking together in one accessible interface.
              </p>
            </div>
            <div>
              <h3>The engineering goal</h3>
              <p>
                Build a complete frontend and backend workflow where customers
                can register, authenticate and manage bookings, while
                administrators can review appointments and manage their
                status with appropriate access controls.
              </p>
            </div>
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.sectionIntro}>
            <span className={styles.eyebrow}>02 / CAPABILITIES</span>
            <h2>Features built around real customer workflows.</h2>
            <p>
              The application connects the public-facing website with
              authenticated customer actions and administrative operations.
            </p>
          </div>

          <div className={styles.capabilityGrid}>
            {capabilities.map((item) => {
              const Icon = item.icon;

              return (
                <article className={styles.featureCard} key={item.title}>
                  <div className={styles.cardIcon}>
                    <Icon size={21} />
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              );
            })}
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.sectionIntro}>
            <span className={styles.eyebrow}>03 / ARCHITECTURE</span>
            <h2>A separated frontend, backend and data layer.</h2>
            <p>
              A conventional full-stack architecture connects the customer
              interface to API endpoints and persistent MongoDB records.
            </p>
          </div>

          <div className={styles.architecture}>
            <div className={styles.architectureNode}>
              <Layers3 size={22} />
              <div>
                <strong>Frontend</strong>
                <span>
                  React · JavaScript · Vite · React Router · Axios · CSS
                </span>
              </div>
            </div>

            <div className={styles.architectureConnector}>
              <span />
            </div>

            <div className={styles.architectureNode}>
              <Code2 size={22} />
              <div>
                <strong>Backend and API</strong>
                <span>
                  Node.js · Express · REST endpoints · JWT middleware ·
                  Role-based access
                </span>
              </div>
            </div>

            <div className={styles.architectureConnector}>
              <span />
            </div>

            <div className={styles.architectureNode}>
              <Database size={22} />
              <div>
                <strong>Data layer</strong>
                <span>MongoDB · Mongoose · User and booking models</span>
              </div>
            </div>
          </div>

          <div className={styles.technologyList}>
            {technologies.map((technology) => (
              <span key={technology}>{technology}</span>
            ))}
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.sectionIntro}>
            <span className={styles.eyebrow}>04 / ENGINEERING</span>
            <h2>Building reliable application workflows.</h2>
            <p>
              The backend enforces authentication, ownership and role
              permissions so that important operations are not dependent
              on frontend visibility alone.
            </p>
          </div>

          <div className={styles.engineeringGrid}>
            {engineeringHighlights.map((item) => {
              const Icon = item.icon;

              return (
                <article className={styles.engineeringCard} key={item.title}>
                  <Icon size={20} />
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.sectionIntro}>
            <span className={styles.eyebrow}>05 / BOOKING WORKFLOW</span>
            <h2>From customer request to admin management.</h2>
            <p>
              The booking workflow connects customer actions with
              administrative review and status management.
            </p>
          </div>

          <div className={styles.workflow}>
            <div className={styles.workflowStep}>
              <span>01</span>
              <div>
                <h3>Customer submits a booking</h3>
                <p>
                  An authenticated customer selects a service, date and time,
                  then submits the request.
                </p>
              </div>
            </div>

            <div className={styles.workflowStep}>
              <span>02</span>
              <div>
                <h3>Booking is stored</h3>
                <p>
                  The backend associates the booking with the authenticated
                  user and stores it in MongoDB.
                </p>
              </div>
            </div>

            <div className={styles.workflowStep}>
              <span>03</span>
              <div>
                <h3>Administrator reviews the request</h3>
                <p>
                  Protected admin endpoints provide access to booking records,
                  search, filtering and status updates.
                </p>
              </div>
            </div>

            <div className={styles.workflowStep}>
              <span>04</span>
              <div>
                <h3>Booking status is updated</h3>
                <p>
                  The administrator can move a booking through its available
                  statuses, including Pending, Confirmed, Completed and
                  Cancelled.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.sectionIntro}>
            <span className={styles.eyebrow}>06 / PROJECT DELIVERY</span>
            <h2>A practical application for a real business context.</h2>
            <p>
              The project combines public information pages with authenticated
              workflows and separate customer and administrator experiences.
            </p>
          </div>

          <div className={styles.statusPanel}>
            <div className={styles.statusHeading}>
              <CheckCircle2 size={21} />
              <h3>Implemented application features</h3>
            </div>

            <ul>
              <li>Responsive automotive website and service pages</li>
              <li>Customer registration, login and profile management</li>
              <li>Authenticated booking creation and management</li>
              <li>Backend booking ownership checks</li>
              <li>Protected administrator booking operations</li>
              <li>Booking search, filtering and status management</li>
              <li>Contact form connected to the backend API</li>
              <li>MongoDB data models for users and bookings</li>
            </ul>

            <div className={styles.statusNote}>
              <Mail size={18} />
              <p>
                The public frontend is available online. Backend API
                availability and production deployment are separate from the
                live frontend and are not represented here as independently
                verified.
              </p>
            </div>
          </div>
        </section>

        <section className={styles.nextProject}>
          <span className={styles.eyebrow}>HAVE A PROJECT IN MIND?</span>
          <h2>Let&apos;s build something meaningful.</h2>
          <div className={styles.nextActions}>
            <Link href="/#contact" className={styles.primaryButton}>
              Get in touch
              <ArrowUpRight size={16} />
            </Link>
            <Link href="/#work" className={styles.secondaryButton}>
              <ArrowLeft size={16} />
              Back to projects
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
