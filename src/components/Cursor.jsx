import { useEffect, useRef } from 'react';
import { gsap, hasFinePointer, prefersReducedMotion } from '@/utils/motion';

/**
 * Contextual cursor. Grows and takes a label over anything that declares one
 * via data-cursor, so hovering a project reads "View" and a prototype reads
 * "Explore" without a tooltip.
 *
 * Desktop pointers only, and never on touch or under reduced motion.
 * pointer-events are off in CSS, so it can never swallow a click.
 */
export default function Cursor() {
  const dotRef = useRef(null);
  const labelRef = useRef(null);

  useEffect(() => {
    if (!hasFinePointer() || prefersReducedMotion()) return undefined;

    const dot = dotRef.current;
    const label = labelRef.current;
    if (!dot) return undefined;

    gsap.set(dot, { xPercent: -50, yPercent: -50 });
    const xTo = gsap.quickTo(dot, 'x', { duration: 0.28, ease: 'power3' });
    const yTo = gsap.quickTo(dot, 'y', { duration: 0.28, ease: 'power3' });

    const onMove = (e) => {
      xTo(e.clientX);
      yTo(e.clientY);
    };

    // Delegated so it keeps working for anything React renders later.
    const onOver = (e) => {
      const target = e.target.closest('[data-cursor], a, button');
      if (!target) return;
      const text = target.dataset?.cursor;

      if (text) {
        label.textContent = text;
        gsap.to(dot, { width: 74, height: 74, duration: 0.32, ease: 'power3' });
        gsap.to(label, { opacity: 1, duration: 0.2 });
      } else {
        gsap.to(dot, { width: 34, height: 34, duration: 0.32, ease: 'power3' });
      }
    };

    const onOut = (e) => {
      if (!e.target.closest('[data-cursor], a, button')) return;
      gsap.to(dot, { width: 12, height: 12, duration: 0.32, ease: 'power3' });
      gsap.to(label, { opacity: 0, duration: 0.15 });
    };

    // Hide when the pointer leaves the window entirely.
    const onLeave = () => gsap.to(dot, { opacity: 0, duration: 0.2 });
    const onEnter = () => gsap.to(dot, { opacity: 1, duration: 0.2 });

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseover', onOver);
    document.addEventListener('mouseout', onOut);
    document.addEventListener('mouseleave', onLeave);
    document.addEventListener('mouseenter', onEnter);

    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseover', onOver);
      document.removeEventListener('mouseout', onOut);
      document.removeEventListener('mouseleave', onLeave);
      document.removeEventListener('mouseenter', onEnter);
    };
  }, []);

  return (
    <div className="cursor" ref={dotRef} aria-hidden="true">
      <span className="cursor-label" ref={labelRef} />
    </div>
  );
}
