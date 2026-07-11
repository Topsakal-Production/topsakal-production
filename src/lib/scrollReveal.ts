import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Applies the standard "fade + rise" reveal to every [data-reveal] element
 * within a root, staggered by [data-reveal-group]. This is the single
 * animation primitive used across every section on the site — sections
 * opt in by adding `data-reveal` to child elements, nothing more.
 */
export function initScrollReveal(root: ParentNode = document): void {
  const groups = new Map<string, Element[]>();

  root.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => {
    const groupKey = el.dataset.revealGroup ?? el.dataset.reveal ?? "default";
    const list = groups.get(groupKey) ?? [];
    list.push(el);
    groups.set(groupKey, list);
  });

  groups.forEach((elements) => {
    ScrollTrigger.batch(elements, {
      start: "top 85%",
      once: true,
      onEnter: (batch) => {
        batch.forEach((el, i) => {
          el.classList.add("is-visible");
          (el as HTMLElement).style.transitionDelay = `${i * 90}ms`;
        });
      },
    });
  });
}

/**
 * Header blur/shrink on scroll — toggles a class the CSS keys off of.
 */
export function initHeaderScrollState(headerSelector = "#site-header"): void {
  const header = document.querySelector<HTMLElement>(headerSelector);
  if (!header) return;

  ScrollTrigger.create({
    start: 0,
    end: "max",
    onUpdate: (self) => {
      header.classList.toggle("is-scrolled", self.scroll() > 24);
    },
  });
}

/**
 * Simple parallax: moves [data-parallax] elements at a configurable speed
 * relative to scroll. Speed is read from data-parallax-speed (default 0.15).
 */
export function initParallax(root: ParentNode = document): void {
  root.querySelectorAll<HTMLElement>("[data-parallax]").forEach((el) => {
    const speed = parseFloat(el.dataset.parallaxSpeed ?? "0.15");
    gsap.to(el, {
      yPercent: speed * 100,
      ease: "none",
      scrollTrigger: {
        trigger: el,
        start: "top bottom",
        end: "bottom top",
        scrub: true,
      },
    });
  });
}

export function refreshScrollTrigger(): void {
  ScrollTrigger.refresh();
}
