import type { Project } from "../data/projects";
import "../style/project-card.css";

type Props = {
    project: Project;
    onOpen?: (slug: string) => void;
}

export function ProjectCard({ project, onOpen}: Props) {
    return (
    <article className="project-card">
      <h3 className="project-card-title">{project.title}</h3>
      <p className="project-card-tagline">{project.tagline}</p>

      <div className="project-tech-list">
        {project.tech.map((t) => (
          <span key={t} className="tech-tag">
            {t}
          </span>
        ))}
      </div>

      <div className="project-links">
        {project.links.repo && (
          <a href={project.links.repo} target="_blank" rel="noreferrer">
            Repo
          </a>
        )}
        {project.links.live && (
          <a href={project.links.live} target="_blank" rel="noreferrer">
            Live
          </a>
        )}
        {project.links.demo && (
          <a href={project.links.demo} target="_blank" rel="noreferrer">
            Demo
          </a>
        )}
        {onOpen && (
          <button
            className="project-details-btn"
            onClick={() => onOpen(project.slug)}
          >
            Details
          </button>
        )}
      </div>
    </article>
  );

}