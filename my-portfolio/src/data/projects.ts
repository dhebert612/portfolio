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

export const projects: Project[] = [
  {
    slug: "planet-viewer",
    title: "Planet Viewer (Skydar)",
    tagline: "Web app that shows visible planets with a 3D viewer.",
    tech: ["React", "TypeScript", "Three.js / R3F", "Node", "MongoDB"],
    highlights: [
      "Calculated planetary positions using an astronomy library",
      "Built a 3D planet sphere viewer and optimized performance",
      "Led a small team and coordinated features and reviews",
    ],
    links: {
      repo: "https://github.com/yourname/yourrepo",
      live: "https://your-live-site.com",
    },
    featured: true,
  },
];