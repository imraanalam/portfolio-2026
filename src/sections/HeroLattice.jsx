import { useEffect, useRef, useState } from 'react';
import Lattice from '@/components/Lattice';
import { prefersReducedMotion, hasFinePointer, gsap } from '@/utils/motion';

/**
 * The motif as a specimen, not as wallpaper.
 *
 * The earlier version put a faint full-bleed grid behind the headline, which
 * reads as texture: the concept was only legible to someone who had already
 * been told about it. Here it is a bounded, labelled panel with chunky cells
 * that cycles through its own state vocabulary, so a visitor watches a system
 * fragment and resolve without reading a word about it.
 *
 * The label is the part that makes it an argument rather than an animation.
 */

const STATES = [
  { key: 'grid', label: 'Ordered', note: 'Every product starts here.' },
  { key: 'scattered', label: 'Fragmented', note: 'One reasonable decision at a time.' },
  { key: 'stack', label: 'Componentised', note: 'Parts, found and named.' },
  { key: 'table', label: 'Structured', note: 'The interface people actually use.' },
];

const DWELL = 2600;

export default function HeroLattice() {
  const [i, setI] = useState(0);
  const panelRef = useRef(null);
  const captionRef = useRef(null);

  // Cycle. Paused entirely under reduced motion, where it rests on the
  // resolved state rather than looping.
  useEffect(() => {
    if (prefersReducedMotion()) {
      setI(3);
      return undefined;
    }
    const id = setInterval(() => setI((n) => (n + 1) % STATES.length), DWELL);
    return () => clearInterval(id);
  }, []);

  // Cross-fade the caption so the label change reads as deliberate.
  useEffect(() => {
    if (prefersReducedMotion()) return undefined;
    const el = captionRef.current;
    if (!el) return undefined;

    const ctx = gsap.context(() => {
      gsap.set(el, { opacity: 0, y: 6 });
      gsap.to(el, { opacity: 1, y: 0, duration: 0.45, ease: 'power3.out' });
    }, el);

    return () => ctx.revert();
  }, [i]);

  useEffect(() => {
    if (!hasFinePointer() || prefersReducedMotion()) return undefined;
    const el = panelRef.current;
    if (!el) return undefined;

    const rx = gsap.quickTo(el, 'rotationY', { duration: 1.1, ease: 'power3' });
    const ry = gsap.quickTo(el, 'rotationX', { duration: 1.1, ease: 'power3' });

    const onMove = (e) => {
      rx((e.clientX / window.innerWidth - 0.5) * 7);
      ry((e.clientY / window.innerHeight - 0.5) * -5);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  const active = STATES[i];

  return (
    <figure className="hero-specimen">
      <div className="hero-specimen-panel" ref={panelRef}>
        {/* Chunky cells: at this count each one reads as a part of a system
            rather than dissolving into a dot screen. */}
        <Lattice state={active.key} cols={11} rows={7} cell={26} className="lattice" />

        <div className="hero-specimen-index" aria-hidden="true">
          {STATES.map((s, n) => (
            <span key={s.key} className={n === i ? 'is-on' : undefined} />
          ))}
        </div>
      </div>

      <figcaption className="hero-specimen-caption" ref={captionRef} aria-live="polite">
        <span className="t-meta">{active.label}</span>
        <span className="hero-specimen-note">{active.note}</span>
      </figcaption>
    </figure>
  );
}
