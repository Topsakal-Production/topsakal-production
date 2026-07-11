import type { Service } from "../types";

export const SERVICES: Service[] = [
  {
    slug: "game-development",
    title: "Game Development",
    description:
      "Full-cycle development in Unreal Engine 5 — systems architecture, gameplay programming, and technical direction from prototype to ship.",
    icon: "controller",
    tags: ["Unreal Engine 5", "Blueprints", "C++", "Systems Design"],
  },
  {
    slug: "virtual-production",
    title: "Virtual Production",
    description:
      "Real-time, in-camera VFX pipelines built on Unreal's virtual production toolset for film, broadcast, and live experiences.",
    icon: "camera",
    tags: ["LED Volume", "Real-Time Render", "Motion Capture"],
  },
  {
    slug: "brand-identity",
    title: "Brand Identity",
    description:
      "Visual systems, typography, and identity design for studios and products that need to feel considered, not decorated.",
    icon: "spark",
    tags: ["Identity Systems", "Typography", "Art Direction"],
  },
  {
    slug: "web-design",
    title: "Web Design",
    description:
      "Cinematic, performance-first websites — the kind that make people stop scrolling. Built on modern static architectures.",
    icon: "layout",
    tags: ["Astro", "Motion Design", "Performance"],
  },
  {
    slug: "game-localization",
    title: "Game Localization",
    description:
      "Full localization pipelines for games shipping across languages and regions, without losing the voice of the original.",
    icon: "globe",
    tags: ["Localization", "QA", "Cultural Adaptation"],
  },
  {
    slug: "voice-over",
    title: "Voice Over",
    description:
      "Casting, direction, and recording of voice performances for games, trailers, and narrative experiences.",
    icon: "mic",
    tags: ["Casting", "Direction", "Studio Recording"],
  },
  {
    slug: "dubbing",
    title: "Dubbing",
    description:
      "Full dubbing production — script adaptation, lip-sync direction, and mixing for international audiences.",
    icon: "waveform",
    tags: ["Script Adaptation", "Lip-Sync", "Mixing"],
  },
  {
    slug: "architecture",
    title: "Architecture",
    description:
      "Real-time architectural visualization and walkthroughs powered by the same engines we use to build worlds.",
    icon: "building",
    tags: ["Archviz", "Real-Time Render", "Unreal Engine"],
  },
  {
    slug: "ai-consulting",
    title: "AI Consulting",
    description:
      "Pragmatic guidance on where AI actually belongs in a production pipeline — and where it doesn't.",
    icon: "cpu",
    tags: ["Pipeline Design", "Tooling", "R&D"],
  },
];
