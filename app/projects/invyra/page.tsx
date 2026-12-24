import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  Code2,
  Database,
  FileText,
  Layers3,
  LockKeyhole,
  Mail,
  Users,
  Workflow,
} from "lucide-react";
import styles from "./page.module.css";

const capabilities = [
  {
    icon: Users,
    title: "Client management",
    description:
      "Manage client profiles and contact information through a centralised workflow connected to persistent application data.",
  },
  {
    icon: FileText,
    title: "Invoice management",
    description:
      "Create, update and manage professional invoices with structured data and consistent business workflows.",
  },
  {
    icon: Layers3,
    title: "PDF generation",
    description:
      "Generate downloadable A4 invoice documents using React PDF, with business and client information.",
  },
  {
    icon: Workflow,
    title: "Reminder infrastructure",
    description:
      "Configure reminder sequences and queue manual or scheduled reminder requests through database-backed workflows.",
  },
];

const engineeringHighlights = [
  {
    icon: LockKeyhole,
    title: "Database security",
    description:
      "Authenticated, user-scoped data access and database-side controls. Row Level Security is enabled on reminder-related tables, with direct access to the delivery queue restricted to privileged operations.",
  },
  {
    icon: Database,
    title: "Data integrity",
    description:
      "Input validation, PostgreSQL constraints and database functions help maintain consistent business records and prevent invalid reminder configurations.",
  },
  {
    icon: Workflow,
    title: "Concurrency control",
    description:
      "PostgreSQL advisory locks, row-level locking and server-side revalidation coordinate concurrent reminder sequence mutations and queue operations.",
  },
  {
    icon: Code2,
    title: "Separation of concerns",
    description:
      "Supabase and PostgreSQL manage persistent application data, while Zustand handles lightweight client-side UI state such as notifications and modal visibility.",
  },
];

const technologies = [
  "Next.js",
  "React",
  "TypeScript",
  "Supabase",
  "PostgreSQL",
  "Zustand",
  "Zod",
  "React PDF",
];

export default function InvyraCaseStudy() {
  return (
    <main className={styles.page}>
      <div className={styles.container}>
        <nav className={styles.topbar} aria-label="Case study navigation">
          <Link href="/#work" className={styles.backLink}>
            <ArrowLeft size={16} />
            Back to portfolio
          </Link>
          <span className={styles.projectLabel}>PROJECT CASE STUDY / 01</span>
        </nav>

        <section className={styles.hero}>
          <div className={styles.heroContent}>
            <span className={styles.eyebrow}>
              SAAS PRODUCT · IN DEVELOPMENT
            </span>
            <h1>
              Invyra<span>.</span>
            </h1>
            <p className={styles.heroSubtitle}>
              Invoicing, client management and payment reminder infrastructure
              — designed to make everyday business administration more
              straightforward.
            </p>

            <div className={styles.heroActions}>
              <a href="#overview" className={styles.primaryButton}>
                Explore the project
                <ArrowDown size={16} />
              </a>
              <a
                href="https://github.com/ionutpetru4046/Invyra-Invoice"
                target="_blank"
                rel="noreferrer"
                className={styles.secondaryButton}
              >
                View source code
                <ArrowUpRight size={16} />
              </a>
            </div>

            <div className={styles.projectMeta}>
              <div>
                <span>PROJECT TYPE</span>
                <strong>SaaS application</strong>
              </div>
              <div>
                <span>ROLE</span>
                <strong>Full Stack Developer</strong>
              </div>
              <div>
                <span>STATUS</span>
                <strong className={styles.status}>
                  <i />
                  In development
                </strong>
              </div>
            </div>
          </div>

          <div className={styles.heroVisual}>
            <div className={styles.imageFrame}>
              <Image
                src="/images/Invyra.png"
                alt="Invyra invoicing platform interface"
                fill
                priority
                unoptimized
                sizes="(max-width: 900px) 100vw, 55vw"
                className={styles.heroImage}
              />
            </div>
            <span className={styles.imageCaption}>
              INVOICE MANAGEMENT PLATFORM
            </span>
          </div>
        </section>

        <section className={styles.section} id="overview">
          <div className={styles.sectionIntro}>
            <span className={styles.eyebrow}>01 / OVERVIEW</span>
            <h2>
              Making invoicing workflows
              <span> simpler and more reliable.</span>
            </h2>
          </div>

          <div className={styles.overviewGrid}>
            <div>
              <h3>The idea</h3>
              <p>
                Invyra is an invoicing application focused on helping small
                businesses and independent professionals organise clients,
                create invoices and manage payment follow-ups in one place.
              </p>
            </div>
            <div>
              <h3>The engineering goal</h3>
              <p>
                Build a maintainable full-stack application with authenticated
                user-scoped data access, reliable invoice workflows and
                database-backed reminder infrastructure — without turning it
                into a full accounting platform.
              </p>
            </div>
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.sectionIntro}>
            <span className={styles.eyebrow}>02 / CAPABILITIES</span>
            <h2>Core product capabilities.</h2>
            <p>
              The application brings the essential invoicing workflow together
              through focused features and a consistent user experience.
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
            <h2>Built with a modern full-stack foundation.</h2>
            <p>
              A clear separation between the application interface, persistent
              data and database-backed business operations.
            </p>
          </div>

          <div className={styles.architecture}>
            <div className={styles.architectureNode}>
              <Layers3 size={22} />
              <div>
                <strong>Frontend</strong>
                <span>Next.js · React · TypeScript</span>
              </div>
            </div>
            <div className={styles.architectureConnector}>
              <span />
            </div>
            <div className={styles.architectureNode}>
              <Code2 size={22} />
              <div>
                <strong>Application logic</strong>
                <span>
                  Server-side data loading · Validation · Zustand UI state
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
                <span>
                  Supabase · PostgreSQL · User-scoped queries · Database controls
                </span>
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
            <h2>Engineering beyond the interface.</h2>
            <p>
              Important engineering decisions focus on data ownership,
              validation, security and predictable behaviour when concurrent
              operations interact.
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
            <span className={styles.eyebrow}>05 / DEVELOPMENT STATUS</span>
            <h2>Built iteratively. Designed to grow.</h2>
            <p>
              Invyra is an active development project. The focus is on
              strengthening the core invoicing experience and completing the
              supporting workflows before launch.
            </p>
          </div>

          <div className={styles.statusPanel}>
            <div className={styles.statusHeading}>
              <CheckCircle2 size={21} />
              <h3>Current development focus</h3>
            </div>
            <ul>
              <li>Core invoice and client management workflows</li>
              <li>Authenticated, user-scoped data access</li>
              <li>Invoice PDF generation</li>
              <li>Reminder queue and processing infrastructure</li>
            </ul>
            <div className={styles.statusNote}>
              <Mail size={18} />
              <p>
                The database-backed reminder queue is implemented, but the
                external email provider integration and background worker are
                not yet implemented.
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
