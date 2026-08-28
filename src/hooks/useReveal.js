import { useEffect, useRef } from 'react';
import { gsap, ScrollTrigger, SplitText, EASE, prefersReducedMotion } from '@/utils/motion';

/**
 * Scroll-triggered entrance for a single element or its direct children.
 *
 * Under reduced motion the element is simply left visible: the initial hidden
 * state is applied here in JS rather than in CSS, so content is never trapped
 * at opacity 0 if animation never runs.
 *
 * @param {'fade'|'rise'|'stagger'|'pop'} variant
 */
export function useReveal(variant = 'rise', { delay = 0, start = 'top 88%' } = {}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return undefined;

    const targets = variant === 'stagger' ? Array.from(el.children) : el;
    const from =
      variant === 'fade'
        ? { opacity: 0 }
        : variant === 'pop'
          ? { opacity: 0, scale: 0.96 }
          : { opacity: 0, y: 22 };

    const ctx = gsap.context(() => {
      gsap.set(targets, from);
      gsap.to(targets, {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: variant === 'pop' ? 0.8 : 1,
        ease: variant === 'pop' ? EASE.back : EASE.out,
        stagger: variant === 'stagger' ? 0.08 : 0,
        delay,
        scrollTrigger: { trigger: el, start, once: true },
      });
    }, el);

    return () => ctx.revert();
  }, [variant, delay, start]);

  return ref;
}

/**
 * Line-by-line masked reveal for display headings.
 *
 * The revert-on-complete is deliberate and was tuned on the previous build:
 * SplitText's line masks clip anything hanging below the baseline, so the
 * wrappers are removed once the animation finishes. Without it, descenders
 * and underline decorations get cut off permanently.
 */
export function useSplitReveal({ delay = 0, start = 'top 88%' } = {}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    if (prefersReducedMotion()) {
      gsap.set(el, { visibility: 'visible' });
      return undefined;
    }

    /* SplitText replaces the element's children with line wrappers, which is
       DOM React believes it owns. Reverting twice (once on complete, once on
       unmount) leaves React reconciling against nodes that no longer exist:
       "removeChild: node is not a child of this node". One revert, ever. */
    let split = null;
    let reverted = false;
    const revertOnce = () => {
      if (!split || reverted) return;
      reverted = true;
      split.revert();
    };

    const ctx = gsap.context(() => {
      split = SplitText.create(el, { type: 'lines', mask: 'lines' });
      gsap.set(el, { visibility: 'visible' });
      gsap.set(split.lines, { yPercent: 115 });
      gsap.to(split.lines, {
        yPercent: 0,
        duration: 1,
        stagger: 0.09,
        ease: EASE.out,
        delay,
        scrollTrigger: { trigger: el, start, once: true },
        // Unwrap once settled, so descenders are not clipped by the masks.
        onComplete: revertOnce,
      });
    }, el);

    return () => {
      revertOnce();
      ctx.revert();
    };
  }, [delay, start]);

  return ref;
}

/**
 * Counts up to a target when scrolled into view. Formats with locale
 * separators so 18000 reads as 18,000.
 */
export function useCounter(to, { duration = 1.6 } = {}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    if (prefersReducedMotion()) {
      el.textContent = Number(to).toLocaleString('en-US');
      return undefined;
    }

    const ctx = gsap.context(() => {
      const obj = { v: 0 };
      gsap.to(obj, {
        v: Number(to),
        duration,
        ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 92%', once: true },
        onUpdate: () => {
          el.textContent = Math.round(obj.v).toLocaleString('en-US');
        },
      });
    }, el);

    return () => ctx.revert();
  }, [to, duration]);

  return ref;
}

export { ScrollTrigger };
