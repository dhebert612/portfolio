type SkillGroup = {
  title: string;
  items: string[];
};

const skillGroups: SkillGroup[] = [
  {
    title: "Languages",
    items: ["TypeScript", "JavaScript", "Python", "C#", "Java", "SQL", "Bash"],
  },
  {
    title: "Frontend",
    items: ["React", "Next.js", "HTML", "CSS"],
  },
  {
    title: "Backend",
    items: ["Flask", "Express", "REST APIs", "WebSockets", "JWT Auth"],
  },
  {
    title: "Databases & Caching",
    items: ["PostgreSQL", "MongoDB", "Supabase"],
  },
  {
    title: "DevOps & Tooling",
    items: ["Docker", "Git", "GitLab CI/CD", "Linux", "AWS", "n8n"],
  },
  {
    title: "Testing & Quality",
    items: ["Pytest", "Mocha/Chai", "ESLint"],
  },
  {
    title: "Concepts",
    items: [
      "OOP",
      "Design Patterns",
      "Networking Fundamentals",
      "Auth (JWT)",
      "Performance Profiling",
    ],
  },
];

export function Experience() {
  return (
    <div className="page-container">
      <h1>Experience</h1>
      <p>
        Computer Science Technology graduate from Dawson College (Montréal, May 2026).
        Focused on full-stack development, data pipelines, and automation engineering.
      </p>

      <section style={{ marginTop: 24 }}>
        <h2 style={{ marginBottom: 12 }}>Work Experience</h2>

        <div style={{ marginBottom: 20 }}>
          <p style={{ fontWeight: 600, marginBottom: 2 }}>Data Engineering Intern — GrayRock Consulting</p>
          <p style={{ color: "var(--color-muted, #888)", marginBottom: 8, fontSize: "0.9em" }}>Apr 2026 – May 2026 · Montréal, QC</p>
          <ul style={{ paddingLeft: 20, margin: 0 }}>
            <li>Built automated multi-vendor data ingestion pipelines using <strong>n8n</strong> with the <strong>Shopify GraphQL API</strong> as a primary data source.</li>
            <li>Designed a five-layer catalog architecture backed by <strong>Supabase/PostgreSQL</strong> for data transformation and storage.</li>
            <li>Implemented data validation and enforced dev/prod separation across pipeline layers.</li>
            <li>Archived processed data to <strong>Google Cloud Storage</strong> and documented pipeline behavior for handoff.</li>
          </ul>
        </div>
      </section>

      <section style={{ marginTop: 24 }}>
        <h2 style={{ marginBottom: 12 }}>Skills</h2>
        {skillGroups.map((group) => (
          <section key={group.title} style={{ marginTop: 16 }}>
            <p style={{ marginBottom: 8, fontWeight: 600 }}>{group.title}:</p>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              {group.items.map((item) => (
                <span key={item} className="tech-tag">
                  {item}
                </span>
              ))}
            </div>
          </section>
        ))}
      </section>
    </div>
  );
}
