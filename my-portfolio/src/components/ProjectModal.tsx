import { useEffect } from "react";
import type { Project } from "../data/projects";

type Props = {
  project: Project | null;
  onClose: () => void;
};

export function ProjectModal({ project, onClose }: Props) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  if (!project) return null;

  return (
    <div className="modal-overlay" role="dialog" aria-modal="true" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Close">Close</button>
        <h2>{project.title}</h2>
        <p>{project.tagline}</p>

        <h3>Highlights</h3>
        <ul>
          {project.highlights.map((h, idx) => (
            <li key={idx}>{h}</li>
          ))}
        </ul>

        <div style={{ marginTop: 12 }}>
          {project.links.repo && (
            <a href={project.links.repo} target="_blank" rel="noreferrer">Repo</a>
          )}
          {project.links.live && (
            <a style={{ marginLeft: 12 }} href={project.links.live} target="_blank" rel="noreferrer">Live</a>
          )}
          {project.links.demo && (
            <a style={{ marginLeft: 12 }} href={project.links.demo} target="_blank" rel="noreferrer">Demo</a>
          )}
        </div>
      </div>
    </div>
  );
}
