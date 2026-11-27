import { Reveal } from "@/components/Reveal";
import { SectionTitle } from "@/components/SectionTitle";
import { Icon } from "@/components/icons";
import { copy } from "@/data/content/es";
import { skillGroups } from "@/data/skills";

export function SkillsSection() {
  return (
    <section
      className="content-section skills-section section-anchor"
      id="habilidades"
      aria-labelledby="skills-title"
    >
      <div className="container">
        <Reveal>
          <SectionTitle
            id="skills-title"
            eyebrow={copy.skills.eyebrow}
            title={copy.skills.title}
            description={copy.skills.description}
          />
        </Reveal>
        <div className="skills-grid">
          {skillGroups.map((group, index) => (
            <Reveal className="skill-card" delay={index * 55} key={group.title}>
              <div className="skill-card-top">
                <span className="skill-icon"><Icon name="code" /></span>
                <span className="skill-count">{String(group.skills.length).padStart(2, "0")}</span>
              </div>
              <h3>{group.title}</h3>
              <p>{group.description}</p>
              <ul className="tag-list" aria-label={`Tecnologías: ${group.title}`}>
                {group.skills.map((skill) => (
                  <li className="skill-tag" key={skill}>{skill}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
