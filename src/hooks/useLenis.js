import { useEffect, useRef } from 'react';
import Lenis from 'lenis';
import { gsap, ScrollTrigger, prefersReducedMotion } from '@/utils/motion';

/**
 * Smooth scrolling, driven by the GSAP ticker so Lenis and ScrollTrigger stay
 * on one clock. Two clocks is what causes triggers to fire at the wrong
 * scroll position.
 *
 * Disabled entirely under prefers-reduced-motion, where native scrolling is
 * both faster and what the visitor asked for.
 */
export function useLenis() {
  const ref = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion()) return undefined;

    const lenis = new Lenis({ lerp: 0.1 });
    ref.current = lenis;

    const onScroll = () => ScrollTrigger.update();
    lenis.on('scroll', onScroll);

    const raf = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    // Exposed so the page-transition veil can stop scrolling mid-navigation.
    window.lenis = lenis;

    return () => {
      gsap.ticker.remove(raf);
      lenis.off('scroll', onScroll);
      lenis.destroy();
      delete window.lenis;
      ref.current = null;
    };
  }, []);

  return ref;
}
