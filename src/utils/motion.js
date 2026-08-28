import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(ScrollTrigger, SplitText);

/* Motion vocabulary. Every animation on the site pulls its timing from here,
   so the whole system can be retuned in one place.
   Fast when communicating, slow when transitioning, subtle when decorative. */
export const EASE = {
  out: 'power4.out',
  inOut: 'power3.inOut',
  expo: 'expo.out',
  back: 'back.out(1.7)',
};

export const DUR = {
  instant: 0.12,
  fast: 0.22,
  base: 0.4,
  slow: 0.7,
  page: 0.9,
};

/* Media queries are read live rather than cached at import, so a visitor who
   flips the OS setting mid-session gets the right behaviour on next mount. */
export const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export const hasFinePointer = () =>
  typeof window !== 'undefined' && window.matchMedia('(pointer: fine)').matches;

/* ScrollTrigger needs a nudge after images decode and after any layout shift
   caused by disclosure widgets. Batched to avoid thrashing on rapid calls. */
let refreshQueued = false;
export function refreshScroll() {
  if (refreshQueued) return;
  refreshQueued = true;
  requestAnimationFrame(() => {
    ScrollTrigger.refresh();
    refreshQueued = false;
  });
}

export { gsap, ScrollTrigger, SplitText };
