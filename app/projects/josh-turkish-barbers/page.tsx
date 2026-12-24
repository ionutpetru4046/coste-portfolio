import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowLeft,
  ArrowUpRight,
  CalendarDays,
  CheckCircle2,
  Code2,
  Layers3,
  MonitorSmartphone,
  MousePointerClick,
  Palette,
  Scissors,
  Sparkles,
} from "lucide-react";
import styles from "./page.module.css";

const capabilities = [
  {
    icon: Scissors,
    title: "Service presentation",
    description:
      "Present barbershop services, descriptions and pricing through dedicated visual service cards, helping customers explore available options.",
  },
  {
    icon: CalendarDays,
    title: "Booking interface",
    description:
      "A dedicated appointment page collects customer details, preferred dates, times and optional notes through a controlled React form.",
  },
  {
    icon: Palette,
    title: "Visual experience",
    description:
      "A cinematic hero section, background video, image gallery and carefully styled layouts create a distinctive barbershop identity.",
  },
  {
    icon: MonitorSmartphone,
    title: "Responsive experience",
    description:
      "Responsive layouts and mobile-friendly navigation make business information and service discovery accessible across screen sizes.",
  },
];

const engineeringHighlights = [
  {
    icon: Layers3,
    title: "Component-based architecture",
    description:
      "The interface is organised into reusable components for navigation, services, gallery, contact information, booking and footer content.",
  },
  {
    icon: Code2,
    title: "React state management",
    description:
      "React useState manages controlled form fields and the local submission-preview state without introducing unnecessary global state.",
  },
  {
    icon: Sparkles,
    title: "Motion and interaction",
    description:
      "Framer Motion and AOS provide animation capabilities, while interactive components support navigation and visual feedback.",
  },
  {
    icon: MousePointerClick,
    title: "Form validation and feedback",
    description:
      "Required fields, browser-native input validation and a client-side confirmation screen demonstrate the intended appointment request experience.",
  },
];

const technologies = [
  "Next.js",
  "React",
  "TypeScript",
  "Tailwind CSS",
  "Framer Motion",
  "AOS",
  "Lucide React",
];

export default function JoshTurkishBarbersCaseStudy() {
  return (
    <main className={styles.page}>
      <div className={styles.container}>
        <nav className={styles.topbar} aria-label="Case study navigation">
          <Link href="/#work" className={styles.backLink}>
            <ArrowLeft size={16} />
            Back to portfolio
          </Link>
          <span className={styles.projectLabel}>PROJECT CASE STUDY / 03</span>
        </nav>

        <section className={styles.hero}>
          <div className={styles.heroContent}>
            <span className={styles.eyebrow}>
              BUSINESS WEBSITE · LIVE WEBSITE
            </span>

            <h1>
              Josh&apos;s Turkish
              <br />
              Barbers<span>.</span>
            </h1>

            <p className={styles.heroSubtitle}>
              A modern barbershop website combining a distinctive visual
              identity, service discovery and an appointment request interface
              for a local business in Dublin.
            </p>

            <div className={styles.heroActions}>
              <a href="#overview" className={styles.primaryButton}>
                Explore the project
                <ArrowDown size={16} />
              </a>
              <a
                href="https://barbershop-website-chi.vercel.app/"
                target="_blank"
                rel="noreferrer"
                className={styles.secondaryButton}
              >
                Visit live website
                <ArrowUpRight size={16} />
              </a>
              <a
                href="https://github.com/ionutpetru4046"
                target="_blank"
                rel="noreferrer"
                className={styles.textButton}
              >
                View GitHub profile
                <Code2 size={16} />
              </a>
            </div>

            <div className={styles.projectMeta}>
              <div>
                <span>PROJECT TYPE</span>
                <strong>Business website</strong>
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
                src="/images/Barber.png"
                alt="Josh's Turkish Barbers website"
                fill
                priority
                unoptimized
                sizes="(max-width: 900px) 100vw, 55vw"
                className={styles.heroImage}
              />
            </div>
            <span className={styles.imageCaption}>
              BARBERSHOP WEBSITE & CUSTOMER EXPERIENCE
            </span>
          </div>
        </section>

        <section className={styles.section} id="overview">
          <div className={styles.sectionIntro}>
            <span className={styles.eyebrow}>01 / OVERVIEW</span>
            <h2>
              Bringing a local barbershop
              <span> into a modern digital experience.</span>
            </h2>
          </div>

          <div className={styles.overviewGrid}>
            <div>
              <h3>The idea</h3>
              <p>
                Josh&apos;s Turkish Barbers is a business website for a
                barbershop in Belmayne, Dublin. It gives customers a central
                place to explore services, view the barbershop&apos;s atmosphere
                and find business contact information.
              </p>
            </div>
            <div>
              <h3>The engineering goal</h3>
              <p>
                Create a visually engaging and responsive website with reusable
                React components, clear navigation and a straightforward
                appointment request interface that works across desktop and
                mobile devices.
              </p>
            </div>
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.sectionIntro}>
            <span className={styles.eyebrow}>02 / CAPABILITIES</span>
            <h2>A digital experience built around the customer.</h2>
            <p>
              The website brings business information, service discovery, visual
              content and appointment request interactions together.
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
            <h2>A modular frontend built with React and Next.js.</h2>
            <p>
              The application uses reusable interface components and client-side
              state for interactive elements and form behaviour.
            </p>
          </div>

          <div className={styles.architecture}>
            <div className={styles.architectureNode}>
              <Layers3 size={22} />
              <div>
                <strong>Application framework</strong>
                <span>Next.js · React · TypeScript · App Router</span>
              </div>
            </div>

            <div className={styles.architectureConnector}>
              <span />
            </div>

            <div className={styles.architectureNode}>
              <Code2 size={22} />
              <div>
                <strong>Interface and interaction</strong>
                <span>
                  Reusable components · React state · Form validation ·
                  Navigation
                </span>
              </div>
            </div>

            <div className={styles.architectureConnector}>
              <span />
            </div>

            <div className={styles.architectureNode}>
              <Palette size={22} />
              <div>
                <strong>Styling and motion</strong>
                <span>Tailwind CSS · Framer Motion · AOS · Lucide React</span>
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
            <h2>Attention to structure, interaction and usability.</h2>
            <p>
              The implementation focuses on reusable components, predictable
              client-side interactions and a consistent responsive interface.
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
            <span className={styles.eyebrow}>05 / BOOKING EXPERIENCE</span>
            <h2>A clear appointment request journey.</h2>
            <p>
              The current booking page demonstrates the intended customer
              interaction, with client-side form state and visual feedback.
            </p>
          </div>

          <div className={styles.workflow}>
            <div className={styles.workflowStep}>
              <span>01</span>
              <div>
                <h3>Customer opens the booking page</h3>
                <p>
                  Visitors can reach the appointment form from the homepage and
                  individual service cards.
                </p>
              </div>
            </div>

            <div className={styles.workflowStep}>
              <span>02</span>
              <div>
                <h3>Appointment details are entered</h3>
                <p>
                  The form collects a name, email address, preferred date,
                  preferred time and optional notes.
                </p>
              </div>
            </div>

            <div className={styles.workflowStep}>
              <span>03</span>
              <div>
                <h3>Client-side validation runs</h3>
                <p>
                  Required fields and browser-native input validation are
                  checked before the local form submission state changes.
                </p>
              </div>
            </div>

            <div className={styles.workflowStep}>
              <span>04</span>
              <div>
                <h3>A confirmation preview is displayed</h3>
                <p>
                  The interface displays a demonstration confirmation screen. No
                  appointment is transmitted or stored by the current
                  implementation.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.sectionIntro}>
            <span className={styles.eyebrow}>06 / PROJECT DELIVERY</span>
            <h2>
              A polished website with a foundation for future booking
              integration.
            </h2>
            <p>
              The live website delivers the public-facing business experience.
              Connecting the booking workflow to a persistent backend remains a
              separate development step.
            </p>
          </div>

          <div className={styles.statusPanel}>
            <div className={styles.statusHeading}>
              <CheckCircle2 size={21} />
              <h3>Implemented website features</h3>
            </div>

            <ul>
              <li>Responsive business homepage and navigation</li>
              <li>Service cards with descriptions and prices</li>
              <li>Dedicated appointment request page</li>
              <li>Controlled form inputs and required-field validation</li>
              <li>Client-side confirmation preview</li>
              <li>Image gallery and visual content</li>
              <li>Business contact information and location map</li>
              <li>Animation and interaction effects</li>
            </ul>

            <div className={styles.statusNote}>
              <CalendarDays size={18} />
              <p>
                Booking limitation: the current form only demonstrates the
                client-side interaction. It is not connected to a database,
                email notification service or appointment management system.
                Real booking submission and manual business confirmation require
                a backend integration.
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
