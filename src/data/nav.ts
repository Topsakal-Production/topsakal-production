import type { NavLink, SocialLink } from "../types";

export const NAV_LINKS: NavLink[] = [
  { label: "Services", href: "/services" },
  { label: "Work", href: "/work" },
  { label: "Labs", href: "/labs" },
  { label: "Journal", href: "/journal" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const SOCIAL_LINKS: SocialLink[] = [
  { label: "Github", href: "https://github.com/topsakalproduction", icon: "github" },
  { label: "LinkedIn", href: "https://linkedin.com/company/topsakalproduction", icon: "linkedin" },
  { label: "Instagram", href: "https://instagram.com/topsakalproduction", icon: "instagram" },
  { label: "Email", href: "mailto:hello@topsakalproduction.com", icon: "email" },
];
