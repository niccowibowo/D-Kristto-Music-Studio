import { gsap, prefersReducedMotion } from './index';

/**
 * OPEN — fullscreen reveal from right (clip-path), staggered menu text.
 *
 * @param {HTMLElement}    overlay - fullscreen <aside>
 * @param {HTMLElement[]}  items   - nav link elements
 * @param {HTMLElement}    bottom  - socials + CTA bar
 */
export function animateSidebarOpen(overlay, items, bottom) {
  if (!overlay) return;

  if (prefersReducedMotion()) {
    gsap.set(overlay, { clipPath: 'inset(0% 0% 0% 0%)' });
    gsap.set(items, { y: 0, opacity: 1 });
    gsap.set(bottom, { y: 0, opacity: 1 });
    return;
  }

  const tl = gsap.timeline();

  // Reveal from right edge (clip-path: left boundary slides 100% → 0%)
  tl.fromTo(
    overlay,
    { clipPath: 'inset(0% 0% 0% 100%)' },
    { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.95, ease: 'power4.out' }
  );

  // Staggered serif menu — slide-up + fade
  tl.fromTo(
    items,
    { y: 60, opacity: 0 },
    {
      y: 0,
      opacity: 1,
      duration: 0.75,
      stagger: 0.075,
      ease: 'power3.out',
    },
    '-=0.45'
  );

  // Socials + CTA
  tl.fromTo(
    bottom,
    { y: 24, opacity: 0 },
    { y: 0, opacity: 1, duration: 0.55, ease: 'power2.out' },
    '-=0.35'
  );

  return tl;
}

/**
 * CLOSE — reverse motion.
 *
 * @param {HTMLElement}    overlay
 * @param {HTMLElement[]}  items
 * @param {HTMLElement}    bottom
 * @param {() => void}     onComplete
 */
export function animateSidebarClose(overlay, items, bottom, onComplete) {
  if (!overlay) { onComplete?.(); return; }

  if (prefersReducedMotion()) {
    gsap.set(overlay, { clipPath: 'inset(0% 0% 0% 100%)' });
    onComplete?.();
    return;
  }

  const tl = gsap.timeline({ onComplete });

  tl.to(bottom, { y: 24, opacity: 0, duration: 0.25, ease: 'power2.in' })
    .to(
      items,
      { y: 40, opacity: 0, duration: 0.3, stagger: 0.03, ease: 'power2.in' },
      '-=0.15'
    )
    .to(
      overlay,
      { clipPath: 'inset(0% 0% 0% 100%)', duration: 0.65, ease: 'power4.in' },
      '-=0.15'
    );

  return tl;
}