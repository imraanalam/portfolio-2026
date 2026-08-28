import { useEffect, useRef, useState } from 'react';
import Lattice from '@/components/Lattice';
import { prefersReducedMotion, hasFinePointer, gsap } from '@/utils/motion';

/**
 * The motif, made honest and operable.
 *
 * An earlier version cycled on a timer with captions asserting a story arc
 * (ordered, then fragmented, then fixed). Two things were wrong with it. The
 * premise was false, since products do not start ordered. And it looped, so a
 * concept named "resolve" never resolved.
 *
 * What the component actually does is arrange one fixed set of cells by
 * different layout rules. That is also what a design system is, so the motif
 * states the real claim: same parts, different rules. The visitor drives it,
 * which turns a decoration into something closer to a specimen.
 */

const RULES = [
  { key: 'grid', label: 'Grid', note: 'The spacing scale everything sits on.' },
  { key: 'table', label: 'Table', note: 'Rows, where most of this work lives.' },
  { key: 'stack', label: 'Components', note: 'Parts, grouped and named.' },
  { key: 'scale', label: 'Ramp', note: 'A token scale, small to large.' },
  { key: 'scattered', label: 'No rule', note: 'The same parts, ungoverned.' },
];

export default function HeroLattice() {
  // Opens ungoverned and settles into the grid: one resolution, not a loop.
  const [active, setActive] = useState('scattered');
  const [touched, setTouched] = useState(false);
  const panelRef = useRef(null);
  const noteRef = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion()) {
      setActive('grid');
      return undefined;
    }
    const id = setTimeout(() => setActive('grid'), 900);
    return () => clearTimeout(id);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion()) return undefined;
    const el = noteRef.current;
    if (!el) return undefined;

    const ctx = gsap.context(() => {
      gsap.set(el, { opacity: 0, y: 5 });
      gsap.to(el, { opacity: 1, y: 0, duration: 0.4, ease: 'power3.out' });
    }, el);

    return () => ctx.revert();
  }, [active]);

  useEffect(() => {
    if (!hasFinePointer() || prefersReducedMotion()) return undefined;
    const el = panelRef.current;
    if (!el) return undefined;

    const rx = gsap.quickTo(el, 'rotationY', { duration: 1.1, ease: 'power3' });
    const ry = gsap.quickTo(el, 'rotationX', { duration: 1.1, ease: 'power3' });

    const onMove = (e) => {
      rx((e.clientX / window.innerWidth - 0.5) * 6);
      ry((e.clientY / window.innerHeight - 0.5) * -4);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  const current = RULES.find((r) => r.key === active) ?? RULES[0];

  return (
    <figure className="hero-specimen">
      <div className="hero-specimen-panel" ref={panelRef}>
        <Lattice state={active} cols={11} rows={7} cell={26} className="lattice" />
      </div>

      <figcaption className="hero-specimen-caption">
        <p className="hero-specimen-claim">
          Same parts. <em>Different rules.</em>
        </p>

        <div className="hero-specimen-rules" role="group" aria-label="Arrange the parts by">
          {RULES.map((r) => (
            <button
              key={r.key}
              type="button"
              aria-pressed={active === r.key}
              className={active === r.key ? 'is-on' : undefined}
              onClick={() => {
                setActive(r.key);
                setTouched(true);
              }}
            >
              {r.label}
            </button>
          ))}
        </div>

        <p className="hero-specimen-note" ref={noteRef} aria-live="polite">
          {current.note}
          {!touched && <span className="hero-specimen-hint"> Try one.</span>}
        </p>
      </figcaption>
    </figure>
  );
}
