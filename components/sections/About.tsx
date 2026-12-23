import { ArrowUpRight, Code2, Layers3, Workflow, MapPin } from "lucide-react";

const principles = [
  {
    icon: Code2,
    number: "01",
    title: "Clean engineering",
    description:
      "Writing maintainable, scalable code with a focus on performance, reliability and long-term quality.",
  },
  {
    icon: Layers3,
    number: "02",
    title: "End-to-end thinking",
    description:
      "Working across the full stack — from database design and backend logic to intuitive user interfaces.",
  },
  {
    icon: Workflow,
    number: "03",
    title: "Purposeful solutions",
    description:
      "Turning real-world requirements into practical digital products that solve meaningful problems.",
  },
];

export default function About() {
  return (
    <section className="about-section section-padding" id="about">
      <div className="container">
        <div className="section-heading">
          <span className="section-eyebrow">
            <span className="eyebrow-line" />A LITTLE ABOUT ME
          </span>

          <h2>
            More than writing code.
            <br />
            <span>Building what matters.</span>
          </h2>
        </div>

        <div className="about-grid">
          <div className="about-intro">
            <p className="about-lead">
              I&apos;m <span>Coste Ionut Petru</span>, a Full Stack Developer based
              in Dublin, Ireland.
            </p>

            <p>
              With 4+ years of hands-on development experience, I build modern
              web applications and digital products using technologies like
              React, Next.js, TypeScript and Node.js.
            </p>

            <p>
              I enjoy taking ideas from concept to implementation — designing
              thoughtful interfaces, building reliable backend systems and
              connecting everything into a cohesive product.
            </p>

            <div className="about-location">
              <MapPin size={16} />
              <span>Dublin, Ireland</span>
            </div>

            <a href="#contact" className="about-link">
              Let&apos;s work together
              <ArrowUpRight size={17} />
            </a>
          </div>

          <div className="about-principles">
            {principles.map((principle) => {
              const Icon = principle.icon;

              return (
                <article className="principle-card" key={principle.number}>
                  <div className="principle-top">
                    <span className="principle-number">{principle.number}</span>
                    <Icon size={21} />
                  </div>

                  <h3>{principle.title}</h3>
                  <p>{principle.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
