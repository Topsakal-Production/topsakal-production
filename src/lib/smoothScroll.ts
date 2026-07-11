import Lenis from "lenis";
import { gsap } from "gsap";

/**
 * Initializes Lenis smooth scrolling and syncs it with GSAP's ticker so that
 * ScrollTrigger stays perfectly in step with the smoothed scroll position.
 * Call once per page load (see BaseLayout.astro inline script).
 */
let lenisInstance: Lenis | null = null;

export function initSmoothScroll(): Lenis {
  if (lenisInstance) return lenisInstance;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const lenis = new Lenis({
    duration: reducedMotion ? 0 : 1.1,
    easing: (t) => 1 - Math.pow(1 - t, 3),
    smoothWheel: !reducedMotion,
    syncTouch: false,
  });

  function raf(time: number) {
    lenis.raf(time);
    requestAnimationFrame(raf);
  }
  requestAnimationFrame(raf);

  // Keep GSAP ScrollTrigger measurements in sync with Lenis scroll events.
  lenis.on("scroll", () => {
    window.dispatchEvent(new CustomEvent("lenis-scroll"));
  });

  gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
  });
  gsap.ticker.lagSmoothing(0);

  lenisInstance = lenis;
  return lenis;
}

export function getSmoothScroll(): Lenis | null {
  return lenisInstance;
}

export function destroySmoothScroll(): void {
  lenisInstance?.destroy();
  lenisInstance = null;
}
