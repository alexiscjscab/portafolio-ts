import type { Project } from "@/data/projects";
import { Icon } from "@/components/icons";
import Image from "next/image";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="project-card">
      {project.image ? (
        <div className="project-image">
          <Image
            src={project.image}
            alt={`Vista previa de ${project.name}`}
            width={720}
            height={420}
            sizes="(max-width: 560px) 100vw, (max-width: 820px) 50vw, 560px"
          />
        </div>
      ) : null}
      <div className="project-card-content">
        <h3>{project.name}</h3>
        <p>{project.description}</p>
        <ul className="tag-list" aria-label={`Tecnologías de ${project.name}`}>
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
        <div className="project-links">
          {project.githubUrl ? (
            <a href={project.githubUrl} target="_blank" rel="noreferrer">
              GitHub <Icon name="arrow-up-right" />
            </a>
          ) : null}
          {project.demoUrl ? (
            <a href={project.demoUrl} target="_blank" rel="noreferrer">
              Demo <Icon name="arrow-up-right" />
            </a>
          ) : null}
          {project.detailsUrl ? (
            <a href={project.detailsUrl}>
              Detalles <Icon name="arrow-up-right" />
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}
