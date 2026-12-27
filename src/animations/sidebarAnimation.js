/**
 * Fullscreen navigation animations (open + close).
 *
 * Motion design inspired by Buff Motion:
 *   1. Overlay reveals via clip-path from the right edge
 *   2. Header (logo + close) fades in
 *   3. Menu items slide in from the right, staggered
 *   4. Abstract geometric graphic scales + translates in
 *   5. Socials + CTA fade up last
 *
 * Close plays the exact reverse so the exit feels deliberate, not abrupt.
 */

import { gsap } from './index';

/**
 * @typedef {Object} SidebarRefs
 * @property {HTMLElement}      overlay - fullscreen <aside>
 * @property {HTMLElement}      header  - top bar (logo + close button)
 * @property {HTMLElement[]}    items   - nav <Link> elements
 * @property {HTMLElement}      graphic - abstract SVG wrapper
 * @property {HTMLElement}      bottom  - socials + CTA container
 */

/**
 * OPEN — reveal overlay from right edge, then stagger content in.
 *
 * @param {SidebarRefs} refs
 * @returns {gsap.core.Timeline}
 */
export function animateSidebarOpen({ overlay, header, items, graphic, bottom }) {
  const tl = gsap.timeline();

  // 1) Overlay reveal — clip from right edge, spreading leftward
  tl.fromTo(
    overlay,
    { clipPath: 'inset(0% 0% 0% 100%)' },
    {
      clipPath: 'inset(0% 0% 0% 0%)',
      duration: 0.9,
      ease: 'power4.out',
    }
  );

  // 2) Header fades + lifts in — starts while overlay is still revealing
  if (header) {
    tl.fromTo(
      header,
      { opacity: 0, y: -20 },
      {
        opacity: 1,
        y: 0,
        duration: 0.5,
        ease: 'power2.out',
      },
      '-=0.5'
    );
  }

  // 3) Menu items slide in from the right, staggered 0.08s apart
  if (items && items.length) {
    tl.fromTo(
      items,
      { x: 80, opacity: 0 },
      {
        x: 0,
        opacity: 1,
        duration: 0.7,
        stagger: 0.08,
        ease: 'power3.out',
      },
      '-=0.35'
    );
  }

  // 4) Abstract graphic scales up + slides in from the right
  if (graphic) {
    tl.fromTo(
      graphic,
      { scale: 0.5, x: 100, opacity: 0 },
      {
        scale: 1,
        x: 0,
        opacity: 1,
        duration: 1,
        ease: 'power3.out',
      },
      '-=0.7'
    );
  }

  // 5) Socials + CTA appear last
  if (bottom) {
    tl.fromTo(
      bottom,
      { y: 30, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.5,
        ease: 'power2.out',
      },
      '-=0.4'
    );
  }

  return tl;
}

/**
 * CLOSE — reverse motion.
 * Returns the timeline; the caller wires `onComplete` to unmount / setState.
 *
 * @param {SidebarRefs & { onComplete?: () => void }} refs
 * @returns {gsap.core.Timeline}
 */
export function animateSidebarClose({
  overlay,
  header,
  items,
  graphic,
  bottom,
  onComplete,
}) {
  const tl = gsap.timeline({ onComplete });

  // Reverse order: bottom → graphic → items → header → overlay
  if (bottom) {
    tl.to(bottom, {
      y: 30,
      opacity: 0,
      duration: 0.3,
      ease: 'power2.in',
    });
  }

  if (graphic) {
    tl.to(
      graphic,
      {
        scale: 0.5,
        x: 100,
        opacity: 0,
        duration: 0.4,
        ease: 'power2.in',
      },
      '-=0.2'
    );
  }

  if (items && items.length) {
    tl.to(
      items,
      {
        x: 80,
        opacity: 0,
        duration: 0.3,
        stagger: 0.03,
        ease: 'power2.in',
      },
      '-=0.3'
    );
  }

  if (header) {
    tl.to(
      header,
      {
        opacity: 0,
        y: -20,
        duration: 0.3,
        ease: 'power2.in',
      },
      '-=0.2'
    );
  }

  // Overlay clips back to the right edge — final beat
  tl.to(
    overlay,
    {
      clipPath: 'inset(0% 0% 0% 100%)',
      duration: 0.6,
      ease: 'power4.in',
    },
    '-=0.2'
  );

  return tl;
}