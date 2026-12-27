/**
 * Scroll-triggered reveal system.
 *
 * Any element marked with the `data-reveal` attribute fades + lifts into
 * view when it crosses 85% of the viewport height.
 *
 * Usage in JSX:
 *   <div data-reveal>...</div>
 *
 * Call `initScrollReveal()` after a route change, and `cleanupScrollReveal()`
 * on unmount / before the next route so triggers don't pile up.
 */

import { gsap, ScrollTrigger } from './index';

/**
 * Attach a ScrollTrigger fade-up to every [data-reveal] element
 * currently in the DOM.
 *
 * @returns {void}
 */
export function initScrollReveal() {
  const elements = gsap.utils.toArray('[data-reveal]');

  elements.forEach((el) => {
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

  // Recalculate trigger positions after layout settles (fonts, images, etc.)
  ScrollTrigger.refresh();
}

/**
 * Kill every active ScrollTrigger.
 * Safe to call even when nothing is registered.
 *
 * @returns {void}
 */
export function cleanupScrollReveal() {
  ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
}