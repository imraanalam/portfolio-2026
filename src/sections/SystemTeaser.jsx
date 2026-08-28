import Lattice from '@/components/Lattice';
import { useSplitReveal, useReveal } from '@/hooks/useReveal';

/**
 * Points at /system, where the site documents its own design system.
 *
 * The claim "I build design systems" is cheap. The page it links to is the
 * proof, because it is generated from the same tokens this page is rendered
 * with: if the system were fiction, this section would look wrong.
 */
export default function SystemTeaser() {
  const headingRef = useSplitReveal();
  const bodyRef = useReveal('stagger');

  return (
    <section className="system-teaser">
      <div className="system-teaser-lattice" aria-hidden="true">
        <Lattice state="scale" cols={18} rows={8} className="lattice" seed={31} />
      </div>

      <div className="wrap system-teaser-inner">
        <p className="t-meta">The design system</p>
        <h2 className="t-h1" data-split ref={headingRef}>
          Built on
          <br />
          <em className="t-serif system-teaser-em">its own system.</em>
        </h2>

        <div className="system-teaser-body" ref={bodyRef}>
          <p className="t-lede">
            Rather than screenshot a component library, /system documents the
            tokens, type scale, spacing and components this page is built from.
            Every value on it is read from the same stylesheet you are looking at.
          </p>
          <p>
            Each component opens to show the design decision behind it, when to
            use it, its accessibility behaviour and how it is implemented. If a
            rule were untrue, this page would be visibly broken.
          </p>
          <a className="btn btn-primary" href="/system.html" data-cursor="Explore">
            Open the system <span aria-hidden="true">&rarr;</span>
          </a>
        </div>
      </div>
    </section>
  );
}
