import type { WorkProject } from "../types";

export const WORK_PROJECTS: WorkProject[] = [
  {
    slug: "the-door",
    title: "THE DOOR",
    subtitle: "A single-player game about what's on the other side.",
    year: "2024 — Present",
    role: "Design, Engineering, Technical Direction",
    engine: "Unreal Engine 5",
    cover: "/images/work/the-door/cover.jpg",
    gallery: [
      "/images/work/the-door/gallery-01.jpg",
      "/images/work/the-door/gallery-02.jpg",
      "/images/work/the-door/gallery-03.jpg",
      "/images/work/the-door/gallery-04.jpg",
    ],
    summary:
      "THE DOOR is a single-player experience built around exploration, environmental puzzles, and a growing threat that forces the player to fight back. Drones patrol, terminals gate progress, and locked doors turn every room into a small negotiation between curiosity and caution.",
    technologies: [
      "Unreal Engine 5",
      "Blueprints",
      "Animation Retargeting",
      "Combat Systems",
      "Procedural Puzzle Logic",
    ],
    featured: true,
  },
];

export const FEATURED_PROJECT = WORK_PROJECTS.find((p) => p.featured) ?? WORK_PROJECTS[0];
