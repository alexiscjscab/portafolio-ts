import { Icon } from "@/components/icons";
import { Reveal } from "@/components/Reveal";
import { copy } from "@/data/content/es";
import { profile } from "@/data/profile";

const terminalLines = [
  { number: "01", content: <><span className="code-purple">const</span> developer = {"{"}</> },
  { number: "02", content: <>  name: <span className="code-green">&quot;Alexis Beas&quot;</span>,</> },
  { number: "03", content: <>  role: <span className="code-green">&quot;Software Developer&quot;</span>,</> },
  { number: "04", content: <>  location: <span className="code-green">&quot;Córdoba, AR&quot;</span>,</> },
  { number: "05", content: <>  mindset: [</> },
  { number: "06", content: <>    <span className="code-cyan">&quot;curiosidad&quot;</span>,</> },
  { number: "07", content: <>    <span className="code-cyan">&quot;aprendizaje&quot;</span>,</> },
  { number: "08", content: <>    <span className="code-cyan">&quot;colaboración&quot;</span></> },
  { number: "09", content: <>  ]</> },
  { number: "10", content: <>{"}"};</> },
];

export function HeroSection() {
  return (
    <section className="hero-section section-anchor" id="inicio" aria-labelledby="hero-title">
      <div className="hero-grid-pattern" aria-hidden="true" />
      <div className="hero-orb hero-orb-one" aria-hidden="true" />
      <div className="hero-orb hero-orb-two" aria-hidden="true" />
      <div className="container hero-layout">
        <div className="hero-copy">
          <Reveal>
            <p className="hero-kicker">
              <span className="status-dot" aria-hidden="true" />
              {copy.hero.eyebrow}
            </p>
            <h1 id="hero-title">
              {copy.hero.titleLead}
              <br />
              <span className="gradient-text">{copy.hero.titleAccent}</span>
              <br />
              {copy.hero.titleTail}
            </h1>
            <p className="hero-description">{copy.hero.description}</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#experiencia">
                {copy.hero.experienceAction}
                <Icon name="arrow-down" />
              </a>
              <a className="button button-secondary" href="#habilidades">
                {copy.hero.skillsAction}
              </a>
              <a className="button button-text" href="#contacto">
                {copy.hero.contactAction}
                <Icon name="arrow-up-right" />
              </a>
              {profile.cvUrl ? (
                <a className="button button-secondary" href={profile.cvUrl} download>
                  {copy.contact.cvLabel}
                  <Icon name="download" />
                </a>
              ) : (
                <span
                  className="cv-unavailable"
                  aria-label={copy.hero.cvUnavailable}
                  title={copy.hero.cvUnavailable}
                >
                  {copy.hero.cvAction}
                </span>
              )}
            </div>
          </Reveal>
        </div>

        <Reveal className="hero-visual" delay={140}>
          <div className="visual-orbit visual-orbit-outer" aria-hidden="true" />
          <div className="visual-orbit visual-orbit-inner" aria-hidden="true" />
          <div className="terminal-card">
            <div className="terminal-topbar">
              <div className="terminal-dots" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
              <span className="terminal-filename">
                <Icon name="code" />
                alexis.ts
              </span>
              <span className="terminal-language">TS</span>
            </div>
            <div className="terminal-code" aria-label="Código decorativo de presentación">
              {terminalLines.map(({ number, content }) => (
                <div className="code-line" key={number} aria-hidden="true">
                  <span className="line-number">{number}</span>
                  <code>{content}</code>
                </div>
              ))}
            </div>
            <div className="terminal-status">
              <span>
                <span className="status-dot" aria-hidden="true" />
                {profile.role}
              </span>
              <span>{profile.location}</span>
            </div>
          </div>
          <div className="floating-chip floating-chip-top" aria-hidden="true">
            <span className="chip-symbol">{"{ }"}</span>
            <span>Build with intent</span>
          </div>
          <div className="floating-chip floating-chip-bottom" aria-hidden="true">
            <span className="chip-pulse" />
            <span>Curiosidad en progreso</span>
          </div>
        </Reveal>
      </div>
      <a className="hero-scroll" href="#sobre-mi">
        <span className="scroll-line" aria-hidden="true" />
        {copy.hero.scrollLabel}
      </a>
    </section>
  );
}
