import { Reveal } from "@/components/Reveal";
import { SectionTitle } from "@/components/SectionTitle";
import { Icon } from "@/components/icons";
import { ProjectCard } from "@/components/ProjectCard";
import { ProjectCardsCarousel } from "@/components/ProjectCardsCarousel";
import { copy } from "@/data/content/es";
import { projects } from "@/data/projects";

export function ProjectsSection() {
  return (
    <section
      className="content-section projects-section section-anchor"
      id="proyectos"
      aria-labelledby="projects-title"
    >
      <div className="container">
        <Reveal>
          <SectionTitle
            id="projects-title"
            eyebrow={copy.projects.eyebrow}
            title={copy.projects.title}
            description={copy.projects.description}
          />
        </Reveal>
        {projects.length > 0 ? (
          <ProjectCardsCarousel>
            {projects.map((project) => (
              <Reveal key={project.name}>
                <ProjectCard project={project} />
              </Reveal>
            ))}
          </ProjectCardsCarousel>
        ) : (
          <Reveal>
            <article className="projects-empty">
              <div className="project-illustration" aria-hidden="true">
                <div className="project-illustration-glow" />
                <div className="project-file project-file-back" />
                <div className="project-file project-file-middle" />
                <div className="project-file project-file-front">
                  <span className="file-topline" />
                  <span className="file-line file-line-short" />
                  <span className="file-line" />
                  <span className="file-line file-line-mid" />
                  <span className="file-caret">_</span>
                </div>
                <span className="project-spark spark-one">✳</span>
                <span className="project-spark spark-two">✦</span>
              </div>
              <div className="projects-empty-copy">
                <span className="eyebrow">
                  <span className="status-dot" aria-hidden="true" />
                  {copy.projects.emptyLabel}
                </span>
                <h3>{copy.projects.emptyTitle}</h3>
                <p>{copy.projects.emptyDescription}</p>
                <div className="projects-empty-meta">
                  <Icon name="code" />
                  <span>{copy.projects.stackLabel}</span>
                  <span className="meta-dash" aria-hidden="true">/</span>
                  <span>En preparación</span>
                </div>
              </div>
            </article>
          </Reveal>
        )}
      </div>
    </section>
  );
}
