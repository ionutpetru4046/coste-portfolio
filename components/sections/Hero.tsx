import { ArrowDown, ArrowRight, Code2, MapPin, Sparkles } from "lucide-react";

const technologies = [
  "React",
  "Next.js",
  "TypeScript",
  "Node.js",
  "PostgreSQL",
  "Supabase",
];

export default function Hero() {
  return (
    <section className="hero-section" id="home">
      <div className="container hero-grid">
        <div className="hero-content">
          <div className="hero-location">
            <MapPin size={14} />
            <span>Dublin, Ireland</span>
            <span className="location-divider">/</span>
            <span>Full Stack Developer</span>
          </div>

          <p className="eyebrow hero-eyebrow">
            Engineering digital experiences
          </p>

          <h1>
            Building digital
            <br />
            products with
            <br />
            <span className="text-gradient">purpose & precision.</span>
          </h1>

          <p className="hero-description">
            I&apos;m Ionut, a Full Stack Developer focused on building modern,
            reliable and user-friendly web applications — from the first idea to
            the final implementation.
          </p>

          <div className="hero-actions">
            <a href="#work" className="button-primary">
              Explore my work <ArrowRight size={17} />
            </a>

            <a href="#contact" className="button-secondary">
              Get in touch <ArrowUpRightIcon />
            </a>
          </div>

          <div className="hero-bottom">
            <span className="hero-bottom-line" />
            <span>Scroll to explore</span>
            <ArrowDown size={14} />
          </div>
        </div>

        <div className="hero-visual">
          <div className="visual-glow" />

          <div className="code-card">
            <div className="code-card-header">
              <div className="window-dots">
                <span />
                <span />
                <span />
              </div>
              <span className="code-file-name">developer.ts</span>
              <Code2 size={16} />
            </div>

            <div className="code-content">
              <p className="code-comment"> A little about my approach</p>
              <p>
                <span className="code-purple">const</span>{" "}
                <span className="code-blue">developer</span> = {"{"}
              </p>
              <p className="code-indent">
                <span className="code-key">name</span>:{" "}
                <span className="code-green">&quot;Ionut Coste&quot;</span>,
              </p>
              <p className="code-indent">
                <span className="code-key">role</span>:{" "}
                <span className="code-green">&quot;Full Stack Developer&quot;</span>,
              </p>
              <p className="code-indent">
                <span className="code-key">location</span>:{" "}
                <span className="code-green">&quot;Dublin, Ireland&quot;</span>,
              </p>
              <p className="code-indent">
                <span className="code-key">focus</span>: [
              </p>
              <p className="code-indent code-more">&quot;Clean architecture&quot;,</p>
              <p className="code-indent code-more">&quot;Useful products&quot;,</p>
              <p className="code-indent code-more">&quot;Reliable systems&quot;</p>
              <p className="code-indent">],</p>
              <p>
                <span className="code-purple">build</span>:{" "}
                <span className="code-yellow">()</span>{" "}
                <span className="code-purple">=&gt;</span>{" "}
                <span className="code-green">
                  &quot;Let&apos;s create.&quot;
                </span>
              </p>
              <p>{"};"}</p>
            </div>

            <div className="code-card-footer">
              <span className="code-status-dot" />
              <span>Turning ideas into products</span>
              <Sparkles size={14} />
            </div>
          </div>

          <div className="tech-panel">
            <p className="tech-panel-label">TECHNOLOGIES I WORK WITH</p>
            <div className="tech-list">
              {technologies.map((technology) => (
                <span key={technology} className="tech-chip">
                  {technology}
                </span>
              ))}
            </div>
          </div>

          <div className="hero-orbit orbit-one" />
          <div className="hero-orbit orbit-two" />
        </div>
      </div>
    </section>
  );
}

function ArrowUpRightIcon() {
  return <ArrowRight size={17} />;
}
