import { useEffect, useRef, useState } from 'react';
import { PROJECTS } from '@/data/projects';
import { useDensity } from '@/hooks/useDensity';
import { gsap, prefersReducedMotion, hasFinePointer } from '@/utils/motion';

/**
 * The work index as one stack rather than six cards.
 *
 * All six projects occupy the same space, overlapping. Moving down the list
 * tunes which one is legible: the focused project resolves to full contrast
 * while the others recede without disappearing, so you can always see that
 * there are six and that you are inside a set.
 *
 * It is the reduction argument applied to navigation. Everything is present;
 * attention is what gets allocated.
 *
 * The list is real links in document order, so keyboard and screen reader
 * users get an ordinary list and the tuning is a pointer enhancement on top.
 */
export default function Tuner() {
  const [active, setActive] = useState(0);
  const { atLeast } = useDensity();
  const stageRef = useRef(null);
  const layerRefs = useRef([]);

  useEffect(() => {
    const layers = layerRefs.current.filter(Boolean);
    if (!layers.length) return undefined;

    const reduced = prefersReducedMotion();

    const ctx = gsap.context(() => {
      layers.forEach((layer, i) => {
        const on = i === active;
        gsap.to(layer, {
          opacity: on ? 1 : 0.12,
          // Unfocused layers sit back rather than vanish, so the set stays
          // visible and the focused one reads as chosen from it.
          scale: on ? 1 : 0.965,
          filter: on ? 'blur(0px)' : 'blur(2px)',
          duration: reduced ? 0 : 0.55,
          ease: 'power3.out',
          overwrite: 'auto',
        });
      });
    }, stageRef);

    return () => ctx.revert();
  }, [active]);

  const onEnter = (i) => {
    if (hasFinePointer()) setActive(i);
  };

  return (
    <section className="tuner" id="work">
      <div className="wrap tuner-head">
        <p className="t-meta">Selected work</p>
        <h2 className="tuner-title">
          Six systems that
          <br />
          <em>got too complex.</em>
        </h2>
      </div>

      <div className="wrap tuner-body">
        {/* The stage is a visual echo of the focused row. Hidden from the
            accessibility tree because the list beside it is the real thing. */}
        <div className="tuner-stage" ref={stageRef} aria-hidden="true">
          {PROJECTS.map((p, i) => (
            <div
              key={p.slug}
              className="tuner-layer"
              ref={(el) => {
                layerRefs.current[i] = el;
              }}
            >
              <span className="tuner-layer-index">{p.index}</span>
              <span className="tuner-layer-client">{p.client}</span>
              <span className="tuner-layer-title">{p.title}</span>
            </div>
          ))}
        </div>

        <ol className="tuner-list">
          {PROJECTS.map((p, i) => (
            <li key={p.slug}>
              <a
                href={p.href}
                className={`tuner-row${i === active ? ' is-on' : ''}`}
                onMouseEnter={() => onEnter(i)}
                onFocus={() => setActive(i)}
                data-cursor="Read"
              >
                <span className="tuner-row-index t-meta">{p.index}</span>
                <span className="tuner-row-main">
                  <span className="tuner-row-client">{p.client}</span>
                  <span className="tuner-row-title">{p.title}</span>
                  {atLeast('standard') && (
                    <span className="tuner-row-argument">{p.argument}</span>
                  )}
                </span>
                <span className="tuner-row-meta t-meta">{p.year}</span>
              </a>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
