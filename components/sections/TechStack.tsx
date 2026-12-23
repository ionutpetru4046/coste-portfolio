import { Braces, Server, Database, Wrench, ArrowUpRight } from "lucide-react";

const skillGroups = [
  {
    number: "01",
    title: "Frontend",
    description: "Interfaces built for usability, performance and scale.",
    icon: Braces,
    skills: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS"],
  },
  {
    number: "02",
    title: "Backend",
    description: "Application logic, APIs and server-side development.",
    icon: Server,
    skills: ["Node.js", "Express.js", "REST APIs"],
  },
  {
    number: "03",
    title: "Database & Services",
    description: "Data modelling, storage and backend infrastructure.",
    icon: Database,
    skills: ["PostgreSQL", "Supabase", "MongoDB"],
  },
  {
    number: "04",
    title: "Tools & Workflow",
    description: "Tools that support a reliable development process.",
    icon: Wrench,
    skills: ["Git", "GitHub", "npm", "Docker"],
  },
];

export default function TechStack() {
  return (
    <section className="stack-section section-padding" id="stack">
      <div className="container">
        <div className="section-heading">
          <span className="section-eyebrow">
            <span className="eyebrow-line" />
            MY TOOLKIT
          </span>

          <h2>
            Technologies behind
            <br />
            <span>the solutions I build.</span>
          </h2>

          <p className="stack-description">
            A practical set of technologies I use to design, develop and deliver
            modern full-stack applications.
          </p>
        </div>

        <div className="stack-grid">
          {skillGroups.map((group) => {
            const Icon = group.icon;

            return (
              <article className="stack-card" key={group.number}>
                <div className="stack-card-top">
                  <span>{group.number}</span>
                  <Icon size={22} />
                </div>

                <h3>{group.title}</h3>
                <p>{group.description}</p>

                <div className="skill-list">
                  {group.skills.map((skill) => (
                    <span className="skill-tag" key={skill}>
                      {skill}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>

        <div className="stack-footer">
          <span>Always learning. Always improving.</span>
          <a href="#projects">
            Explore my work
            <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
