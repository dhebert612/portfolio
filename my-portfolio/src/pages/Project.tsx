import { projects } from "../data/projects";
import { ProjectCard } from "../components/ProjectCard";

export function Project() {
  const featured = projects.filter((p) => p.featured);

  return (
    <div className="page-container">
      <h1>Projects</h1>
      {projects.map((p) => (
        <article key={p.slug} style={{ border: "1px solid #e5e7eb", borderRadius: 12, padding: 16 }}>
          <h3 style={{ margin: 0 }}>{p.title}</h3>
          <p style={{ marginTop: 8 }}>{p.tagline}</p>

          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {p.tech.map((t) => (
              <span key={t} style={{ border: "1px solid #e5e7eb", borderRadius: 999, padding: "4px 8px", fontSize: 12 }}>
                {t}
              </span>
            ))}
          </div>
        </article>
      ))}
    </div>
  );
}
