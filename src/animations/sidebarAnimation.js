/**
 * Minimal fullscreen navigation animations.
 *
 * Motion:
 *   1. Overlay slides in from the right (xPercent 100 → 0)
 *   2. Menu items fade + translateY in, staggered 0.07s
 *
 * Close plays the exact reverse.
 */

import { gsap } from './index';

/**
 * OPEN.
 *
 * @param {HTMLElement}      overlay - fullscreen <aside>
 * @param {HTMLElement[]}    items   - nav <Link> elements
 * @returns {gsap.core.Timeline}
 */
export function animateSidebarOpen(overlay, items) {
  const tl = gsap.timeline();

  // Overlay slide-in
  tl.fromTo(
    overlay,
    { xPercent: 100 },
    { xPercent: 0, duration: 0.8, ease: 'power4.out' }
  );

  // Staggered menu items — fade + lift
  if (items && items.length) {
    tl.fromTo(
      items,
      { y: 40, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.7,
        stagger: 0.07,
        ease: 'power3.out',
      },
      '-=0.4'
    );
  }

  return tl;
}

/**
 * CLOSE — reverse.
 *
 * @param {HTMLElement}    overlay
 * @param {HTMLElement[]}  items
 * @param {() => void}     onComplete
 * @returns {gsap.core.Timeline}
 */
export function animateSidebarClose(overlay, items, onComplete) {
  const tl = gsap.timeline({ onComplete });

  if (items && items.length) {
    tl.to(items, {
      y: 40,
      opacity: 0,
      duration: 0.3,
      stagger: 0.03,
      ease: 'power2.in',
    });
  }

  tl.to(
    overlay,
    {
      xPercent: 100,
      duration: 0.55,
      ease: 'power4.in',
    },
    '-=0.15'
  );

  return tl;
}