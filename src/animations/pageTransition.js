import { gsap, prefersReducedMotion } from './index';

/**
 * Fade + lift the page container in on route change.
 */
export function animatePageIn(container) {
  if (!container) return;

  if (prefersReducedMotion()) {
    gsap.set(container, { opacity: 1, y: 0 });
    return;
  }

  gsap.fromTo(
    container,
    { opacity: 0, y: 20 },
    { opacity: 1, y: 0, duration: 0.75, ease: 'power3.out', clearProps: 'transform' }
  );
}