import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export { gsap, ScrollTrigger };

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export { animatePageIn } from './pageTransition';
export { animateSidebarOpen, animateSidebarClose } from './sidebarAnimation';
export { initScrollReveal, cleanupScrollReveal } from './scrollReveal';