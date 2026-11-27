import { Reveal } from "@/components/Reveal";
import { SectionTitle } from "@/components/SectionTitle";
import { Icon } from "@/components/icons";
import { copy } from "@/data/content/es";
import { experience } from "@/data/experience";

export function ExperienceSection() {
  return (
    <section
      className="content-section experience-section section-anchor"
      id="experiencia"
      aria-labelledby="experience-title"
    >
      <div className="container">
        <Reveal>
          <SectionTitle
            id="experience-title"
            eyebrow={copy.experience.eyebrow}
            title={copy.experience.title}
            description={copy.experience.description}
          />
        </Reveal>
        <div className="experience-list">
          {experience.map((entry, index) => (
            <Reveal key={`${entry.organization}-${entry.role}`} delay={index * 100}>
              <article className="experience-card">
                <div className="experience-marker" aria-hidden="true">
                  <span>0{index + 1}</span>
                </div>
                <div className="experience-card-main">
                  <div className="experience-card-heading">
                    <div>
                      <span className="experience-label">{copy.experience.entryLabel}</span>
                      <h3>{entry.organization}</h3>
                      <p className="experience-role">{entry.role}</p>
                    </div>
                    {entry.period ? (
                      <span className="experience-period">{entry.period}</span>
                    ) : null}
                  </div>
                  <p className="experience-context">{entry.context}</p>
                  <p className="experience-summary">{entry.summary}</p>
                  <h4>{copy.experience.contributionsLabel}</h4>
                  <ul className="experience-points">
                    {entry.contributions.map((contribution) => (
                      <li key={contribution}>
                        <Icon name="arrow-up-right" />
                        <span>{contribution}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="experience-card-decoration" aria-hidden="true">
                  <span>AB</span>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
