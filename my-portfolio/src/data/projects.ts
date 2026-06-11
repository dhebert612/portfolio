export type Project = {
    slug: string;
    title: string;
    tagline: string;
    tech: string[];
    highlights: string[];
    links: {
        repo?: string;
        live?: string;
        demo?: string;
    };
    featured?: boolean;
}

import fireworksVideo from "./fireworks.mp4";

export const projects: Project[] = [
  {
    slug: "planet-viewer",
    title: "Planet Viewer (Skydar)",
    tagline: "Web app that shows visible planets with a 3D viewer.",
    tech: ["React", "JavaScript", "Three.js / R3F", "Node", "MongoDB", "Express"],
    highlights: [
      "Calculated planetary positions using an <strong>astronomy library</strong>.",
      "Built a 3D planet sphere viewer and optimized performance.",
      "Led a small team and coordinated features and reviews.",
      "Created an <strong>API</strong> which returns planet coordinates based on time and location."
    ],
    links: {
      repo: "https://github.com/dhebert612/skydar",
    },
    featured: true,
  },
  {
    slug: "steamless",
    title: "Steamless",
    tagline: "Steam game discovery platform built with a four-person Agile team.",
    tech: ["Next.js", "TypeScript", "Prisma", "Azure SQL"],
    highlights: [
      "Built the <strong>Comments, Friends Feed, and Reviews</strong> features end-to-end, along with the shared database layer using Prisma.",
      "Favored <strong>Server Components</strong> over client-side fetching to reduce bundle size and improve page load performance.",
      "Collaborated with a four-person team using <strong>merge requests, code reviews</strong>, and Agile sprints.",
      "Gave a lightning talk on Next.js anti-patterns, specifically the misuse of <code>useEffect</code> + client fetch instead of Server Components."
    ],
    links: {
      repo: "https://github.com/dhebert612/steamless",
    },
    featured: true,
  },
  {
    slug: "fireworks-simulation",
    title: "Fireworks Simulation",
    tagline: "MonoGame fireworks simulation with particle physics and clean architecture patterns.",
    tech: ["C#", ".NET", "MonoGame", "OOP", "Design Patterns"],
    highlights: [
      "Simulated particles with gravity, impulses, lifespan decay, and momentum inheritance for realistic bursts.",
      "Applied <strong>interface-driven design</strong> with <strong>immutable models</strong> and guard clauses for safer state management.",
      "Used <strong>Factory pattern</strong> and <strong>lazy initialization</strong> to control object creation and improve performance characteristics.",
      "Built reusable <strong>effect/pattern abstractions</strong> to generate varied firework behaviors."
    ],
    links: {
      repo: "https://github.com/dhebert612/firework-simulator",
      demo: fireworksVideo
    },
    featured: false,
  },
  {
    slug: "office-hour-scheduler",
    title: "Office-Hour Scheduler",
    tagline: "Flask REST API for scheduling with roles, JWT auth, and PostgreSQL.",
    tech: ["Flask", "PostgreSQL", "JWT", "Docker"],
    highlights: [
      "Implemented <strong>RESTful APIs</strong> with role-based access control for students, teachers, and admins.",
      "Added <strong>JWT authentication</strong> with refresh tokens; structured the app using <strong>Blueprints</strong> + <strong>factory pattern</strong>.",
      "Introduced simple caching for frequently accessed data to reduce repeated queries.",
      "Containerized the service with <strong>Docker</strong> for reproducible local and deployment environments."
    ],
    links: {
      repo: "https://github.com/dhebert612/office-hour-scheduler",
    },
    featured: true,
  }
];