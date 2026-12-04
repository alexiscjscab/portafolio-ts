import type { Project } from "@/data/projects";
import { Icon } from "@/components/icons";
import { ProjectImageCarousel } from "@/components/ProjectImageCarousel";
import Image from "next/image";

export function ProjectCard({ project }: { project: Project }) {
  const images = project.images ?? (project.image
    ? [{ src: project.image, alt: `Vista previa de ${project.name}` }]
    : []);

  return (
    <article className="project-card">
      {images.length > 0 ? (
        <div className="project-image">
          {images.length > 1 ? (
            <ProjectImageCarousel
              images={images}
              projectName={project.name}
            />
          ) : (
            <Image
              src={images[0].src}
              alt={images[0].alt}
              width={720}
              height={420}
              sizes="(max-width: 560px) 100vw, (max-width: 820px) 50vw, 560px"
            />
          )}
        </div>
      ) : null}
      <div className="project-card-content">
        <h3>{project.name}</h3>
        {project.tagline ? (
          <p className="project-card-tagline">{project.tagline}</p>
        ) : null}
        {project.demoUrl ? (
          <a
            className="project-demo-link"
            href={project.demoUrl}
            target="_blank"
            rel="noreferrer"
          >
            Demo <Icon name="arrow-up-right" />
          </a>
        ) : null}
        {project.repositories ? (
          <div
            className="project-repository-links"
            aria-label={`Repositorios de ${project.name}`}
          >
            {project.repositories.map((repository) => (
              <a
                href={repository.url}
                key={repository.label}
                target="_blank"
                rel="noreferrer"
              >
                {repository.label} <Icon name="arrow-up-right" />
              </a>
            ))}
          </div>
        ) : null}
        <p>{project.description}</p>
        <details className="project-details" name="project-details">
          <summary>
            <span className="project-details-open">Ver más información</span>
            <span className="project-details-close">Mostrar menos</span>
          </summary>
          <div className="project-details-content">
            <ul
              className="tag-list"
              aria-label={`Tecnologías de ${project.name}`}
            >
              {project.technologies.map((technology) => (
                <li className="skill-tag" key={technology}>
                  {technology}
                </li>
              ))}
            </ul>
            {project.highlights.length > 0 ? (
              <ul className="project-highlights">
                {project.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
            ) : null}
            {project.featureGroups ? (
              <div className="project-feature-groups">
                {project.featureGroups.map((group) => (
                  <section className="project-feature-group" key={group.title}>
                    <h4>{group.title}</h4>
                    <ul>
                      {group.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </section>
                ))}
              </div>
            ) : null}
            {project.githubUrl || project.detailsUrl ? (
              <div className="project-links">
                {project.githubUrl ? (
                  <a href={project.githubUrl} target="_blank" rel="noreferrer">
                    GitHub <Icon name="arrow-up-right" />
                  </a>
                ) : null}
                {project.detailsUrl ? (
                  <a href={project.detailsUrl}>
                    Detalles <Icon name="arrow-up-right" />
                  </a>
                ) : null}
              </div>
            ) : null}
          </div>
        </details>
      </div>
    </article>
  );
}
