export interface Service {
  id: string;
  title: string;
  slug: string;
  shortDescription: string;
  description: string;
  features: string[];
  icon: string;
}

export const services: Service[] = [
  {
    id: "svc-game-development",
    title: "Game Development",
    slug: "game-development",
    shortDescription:
      "Full-cycle game development built on real-time engines and systems-first thinking.",
    description:
      "We design and build games the way we'd want to play them — with mechanics that hold up under scrutiny and systems that scale without collapsing under their own complexity. Our engineering work spans gameplay architecture, combat and progression systems, tools, and technical direction across the full production timeline, from first prototype to shipped title.",
    features: [
      "Gameplay systems architecture",
      "Unreal Engine 5 & Blueprint development",
      "Combat, progression, and AI systems",
      "Technical direction and pipeline design",
      "Playable prototyping and iteration",
    ],
    icon: "controller",
  },
  {
    id: "svc-virtual-production",
    title: "Virtual Production",
    slug: "virtual-production",
    shortDescription:
      "Real-time, in-camera VFX pipelines for film, broadcast, and live experiences.",
    description:
      "Virtual production collapses the line between principal photography and post — but only if the pipeline behind it is built correctly. We design and operate real-time rendering setups, LED volume workflows, and camera-tracked environments that let creative teams see the final image while they're still shooting it.",
    features: [
      "LED volume & in-camera VFX setup",
      "Real-time environment rendering",
      "Camera tracking and integration",
      "On-set technical supervision",
      "Broadcast and live-event pipelines",
    ],
    icon: "camera",
  },
  {
    id: "svc-brand-identity",
    title: "Brand Identity",
    slug: "brand-identity",
    shortDescription:
      "Visual identity systems built for studios and products that need to feel considered.",
    description:
      "A brand is a set of decisions that compound over time — a mark, a palette, a voice, applied consistently enough that it starts to feel inevitable. We build identity systems from first principles: typography, color, tone, and motion, documented clearly enough that they hold up long after we've handed them off.",
    features: [
      "Visual identity & logo systems",
      "Typography and color systems",
      "Brand guidelines documentation",
      "Voice and tone direction",
      "Applications across digital and print",
    ],
    icon: "spark",
  },
  {
    id: "svc-website-development",
    title: "Website Development",
    slug: "website-development",
    shortDescription:
      "Cinematic, performance-first websites built on modern static architectures.",
    description:
      "Most studio websites are built to be finished, not experienced. We build ours — and yours — to be the latter: fast, deliberate, and paced like a piece of motion design rather than a brochure. Every site we ship is held to the same bar we'd hold a game build to: it has to perform under real conditions, not just in a demo.",
    features: [
      "Astro & modern static architecture",
      "GSAP-driven motion and scroll design",
      "Performance and Core Web Vitals optimization",
      "Accessible, semantic front-end engineering",
      "SEO and structured data implementation",
    ],
    icon: "layout",
  },
  {
    id: "svc-game-localization",
    title: "Game Localization",
    slug: "game-localization",
    shortDescription:
      "End-to-end localization pipelines that preserve tone across languages and markets.",
    description:
      "Localization done well is invisible — players in every market feel like the game was written for them first. We manage full localization pipelines, from initial text extraction through cultural adaptation, linguistic QA, and final integration, keeping a project's voice intact no matter how many languages it ships in.",
    features: [
      "Multi-language localization pipelines",
      "Cultural and contextual adaptation",
      "Linguistic and functional QA",
      "Terminology and glossary management",
      "Post-launch localization support",
    ],
    icon: "globe",
  },
  {
    id: "svc-voice-over-dubbing",
    title: "Voice Over & Dubbing",
    slug: "voice-over-dubbing",
    shortDescription:
      "Casting, direction, and studio production for voice performances that carry a story.",
    description:
      "Performance is the difference between a line of dialogue and a moment a player remembers. We handle casting, direction, and studio recording for voice-over work, along with full dubbing production — script adaptation, lip-sync direction, and mixing — for teams bringing a project to international audiences.",
    features: [
      "Voice casting and creative direction",
      "Professional studio recording",
      "Script adaptation for dubbing",
      "Lip-sync direction and timing",
      "Audio mixing and mastering",
    ],
    icon: "mic",
  },
  {
    id: "svc-creative-direction",
    title: "Creative Direction",
    slug: "creative-direction",
    shortDescription:
      "Senior creative oversight that keeps a project coherent from concept to delivery.",
    description:
      "Ambitious projects rarely fail from a lack of ideas — they fail from too many, pulling in different directions. We provide senior creative direction that sets a clear vision early and holds every discipline, from art to writing to engineering, accountable to it through production.",
    features: [
      "Creative vision and concept development",
      "Cross-discipline art direction",
      "Narrative and tone consistency",
      "Production oversight and quality control",
      "Stakeholder and client presentation",
    ],
    icon: "eye",
  },
  {
    id: "svc-ai-solutions",
    title: "AI Solutions",
    slug: "ai-solutions",
    shortDescription:
      "Pragmatic AI integration for production pipelines — where it earns its place and nowhere else.",
    description:
      "AI is a tool, not a strategy, and we treat it that way. We help studios and teams identify where machine learning and generative tooling genuinely improve a pipeline — asset iteration, QA automation, content tooling — and where it introduces more risk than it removes, so the technology serves the work instead of the other way around.",
    features: [
      "AI pipeline audits and strategy",
      "Custom tooling and automation",
      "Generative asset workflows",
      "QA and testing automation",
      "Responsible-use guidelines and training",
    ],
    icon: "cpu",
  },
];