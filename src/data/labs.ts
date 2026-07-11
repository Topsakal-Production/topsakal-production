import type { LabExperiment } from "../types";

export const LAB_EXPERIMENTS: LabExperiment[] = [
  {
    slug: "volumetric-fog-shader",
    title: "Volumetric Fog Shader",
    category: "Shaders",
    description: "A lightweight ray-marched fog volume for real-time cinematic lighting.",
    status: "active",
  },
  {
    slug: "procedural-corridor-generator",
    title: "Procedural Corridor Generator",
    category: "Procedural",
    description: "Rule-based level fragment generator for tension-paced corridor sequences.",
    status: "active",
  },
  {
    slug: "enemy-behavior-research",
    title: "Enemy Behavior Research",
    category: "AI",
    description: "Utility-based decision making for enemies that read as reactive, not scripted.",
    status: "concept",
  },
  {
    slug: "blueprint-node-linter",
    title: "Blueprint Node Linter",
    category: "Tools",
    description: "An internal tool that flags dangling pins, phantom components, and dead events.",
    status: "active",
  },
  {
    slug: "animation-layering-notes",
    title: "Animation Layering Notes",
    category: "Blueprints",
    description: "Working notes on multi-threaded anim update safety in Linked Anim Layer setups.",
    status: "active",
  },
  {
    slug: "grain-and-light-research",
    title: "Grain & Light Research",
    category: "Research",
    description: "Studying how film grain and bloom thresholds change perceived material quality.",
    status: "archived",
  },
];
