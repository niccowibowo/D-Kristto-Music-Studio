/**
 * Animation module entry point.
 *
 * Registers GSAP plugins once for the entire app and re-exports every
 * animation helper so components only ever import from `animations/`.
 *
 * Usage in components:
 *   import { animatePageIn, initScrollReveal, gsap } from '../animations';
 */

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register plugins a single time — must happen before any tween/scrollTrigger is created
gsap.registerPlugin(ScrollTrigger);

// Re-export the configured library so consumers don't import gsap directly
export { gsap, ScrollTrigger };

// Animation helpers
export { animatePageIn } from './pageTransition';
export { animateSidebarOpen, animateSidebarClose } from './sidebarAnimation';
export { initScrollReveal, cleanupScrollReveal } from './scrollReveal';