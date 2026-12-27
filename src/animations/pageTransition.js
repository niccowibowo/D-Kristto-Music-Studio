/**
 * Page entrance animation.
 *
 * Runs once per route change from App.jsx. Fades the page container in
 * while lifting it slightly — a subtle "rise" that matches the modern
 * retro editorial feel of the site.
 */

import { gsap } from './index';

/**
 * Fade + lift the page container in on route change.
 *
 * @param {HTMLElement | null} container - the page root element (via ref)
 * @returns {gsap.core.Tween | undefined}
 */
export function animatePageIn(container) {
  if (!container) return;

  return gsap.fromTo(
    container,
    {
      opacity: 0,
      y: 24,
    },
    {
      opacity: 1,
      y: 0,
      duration: 0.75,
      ease: 'power3.out',
      // Clear inline styles after the tween so subsequent renders are clean
      clearProps: 'transform',
    }
  );
}