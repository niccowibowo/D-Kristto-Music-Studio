import { gsap } from './index';

/**
 * Fullscreen nav — OPEN.
 * Reveal via clip-path from right edge, then stagger content in.
 *
 * @param {Object} refs
 * @param {HTMLElement} refs.overlay - fullscreen aside
 * @param {HTMLElement} refs.header  - top bar (logo + close)
 * @param {HTMLElement[]} refs.items - nav link elements
 * @param {HTMLElement} refs.graphic - abstract SVG wrapper
 * @param {HTMLElement} refs.bottom  - socials + CTA container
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

  // 2) Header fades in
  if (header) {
    tl.fromTo(
      header,
      { opacity: 0, y: -20 },
      { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' },
      '-=0.5'
    );
  }

  // 3) Menu items slide in from the right, staggered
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

  // 4) Graphic scales + translates in from the right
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

  // 5) Bottom (socials + CTA) fades up after the menu
  if (bottom) {
    tl.fromTo(
      bottom,
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.5, ease: 'power2.out' },
      '-=0.4'
    );
  }

  return tl;
}

/**
 * Fullscreen nav — CLOSE (reverse motion).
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
      { opacity: 0, y: -20, duration: 0.3, ease: 'power2.in' },
      '-=0.2'
    );
  }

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