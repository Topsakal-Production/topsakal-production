/**
 * Shared domain types for TOPSAKAL PRODUCTION.
 * Keeping these centralized means data/*.ts files and components
 * share one contract — change a shape once, get type errors everywhere
 * that needs updating.
 */

export interface NavLink {
  label: string;
  href: string;
}

export interface SocialLink {
  label: string;
  href: string;
  icon: "github" | "linkedin" | "instagram" | "email";
}

export interface Service {
  slug: string;
  title: string;
  description: string;
  icon: string; // icon key, resolved by <Icon />
  tags: string[];
}

export interface WorkProject {
  slug: string;
  title: string;
  subtitle: string;
  year: string;
  role: string;
  engine: string;
  cover: string;
  gallery: string[];
  summary: string;
  technologies: string[];
  featured?: boolean;
}

export interface LabExperiment {
  slug: string;
  title: string;
  category: "Shaders" | "AI" | "Procedural" | "Tools" | "Research" | "Blueprints";
  description: string;
  status: "active" | "archived" | "concept";
}

export interface JournalMeta {
  title: string;
  description: string;
  date: string;
  category: string;
  readingTime: string;
  slug: string;
}
