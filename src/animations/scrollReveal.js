import { gsap, ScrollTrigger, prefersReducedMotion } from './index';

/**
 * Attach ScrollTrigger fade-up to every [data-reveal] element.
 * Image reveals use [data-reveal-image] with clip-path.
 */
export function initScrollReveal() {
  if (prefersReducedMotion()) {
    document
      .querySelectorAll('[data-reveal], [data-reveal-image]')
      .forEach((el) => gsap.set(el, { opacity: 1, y: 0, clipPath: 'inset(0% 0% 0% 0%)' }));
    return;
  }

  // Text / block reveals
  gsap.utils.toArray('[data-reveal]').forEach((el) => {
    gsap.fromTo(
      el,
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          toggleActions: 'play none none none',
        },
      }
    );
  });

  // Image clip-path reveals
  gsap.utils.toArray('[data-reveal-image]').forEach((el) => {
    gsap.fromTo(
      el,
      { clipPath: 'inset(0% 0% 100% 0%)' },
      {
        clipPath: 'inset(0% 0% 0% 0%)',
        duration: 1.2,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          toggleActions: 'play none none none',
        },
      }
    );
  });

  ScrollTrigger.refresh();
}

export function cleanupScrollReveal() {
  ScrollTrigger.getAll().forEach((t) => t.kill());
}