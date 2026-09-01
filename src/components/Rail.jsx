import { useEffect, useRef, useState } from 'react';
import DensityControl from '@/components/DensityControl';

/**
 * The document's index, fixed to the edge.
 *
 * Every page is a numbered document, so it gets a running index: where you
 * are, what is left, and the lever that decides how much of it exists. It
 * replaces the usual sticky nav-plus-progress-bar with something that is
 * actually about this document rather than about the site.
 *
 * Built from the sections present on the page, so it cannot fall out of step
 * with them. Hidden below the breakpoint where it would crowd the text.
 */
export default function Rail({ sections = [] }) {
  const [active, setActive] = useState(0);
  const ref = useRef(null);

  useEffect(() => {
    if (!sections.length) return undefined;

    const nodes = sections
      .map((s) => document.getElementById(s.id))
      .filter(Boolean);
    if (!nodes.length) return undefined;

    // Nearest section to a line a third down the viewport: the thing you are
    // reading, rather than the thing that happens to have entered.
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const i = nodes.indexOf(e.target);
          if (i !== -1) setActive(i);
        }
      },
      { rootMargin: '-33% 0px -60% 0px', threshold: 0 },
    );

    nodes.forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, [sections]);

  if (!sections.length) return null;

  return (
    <aside className="rail" ref={ref} aria-label="Document index">
      <ol className="rail-list">
        {sections.map((s, i) => (
          <li key={s.id}>
            <a
              href={`#${s.id}`}
              className={i === active ? 'is-on' : undefined}
              aria-current={i === active ? 'true' : undefined}
            >
              <span className="rail-n">{String(i + 1).padStart(2, '0')}</span>
              <span className="rail-t">{s.label}</span>
            </a>
          </li>
        ))}
      </ol>

      <div className="rail-lever">
        <DensityControl compact />
      </div>
    </aside>
  );
}
