import { useEffect, useMemo, useRef } from 'react';
import { gsap, EASE, prefersReducedMotion, hasFinePointer } from '@/utils/motion';

/**
 * The site's recurring motif: a modular lattice that is simultaneously a
 * spacing grid, a data table and a component sheet. It carries the argument
 * of the portfolio (fragmented systems resolving into ordered ones) using
 * the same three artefacts the work is actually about.
 *
 * One component, a fixed set of named states, and documented transition
 * rules. The motif is itself a small design system, which is the claim the
 * site is making.
 *
 * Rendered as SVG transforms only. No WebGL, no canvas, no per-frame layout.
 */

/* The viewBox is derived from cols and rows rather than fixed, so a cell is
   always square and the grid lines up exactly with a container of the same
   aspect. A fixed 2:1 box cropped under "slice" and the cells drifted out of
   register with the panel behind them. */
const UNIT = 100;
const DEFAULT_CELL = 26; // unit cell edge, scaled per state


/* Deterministic pseudo-randomness. Seeded so the "scattered" state is
   identical on every load and every machine: a motif that reshuffles each
   visit reads as noise rather than as a system. */
function mulberry32(seed) {
  return function rand() {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const LAYOUTS = {
  /* Order imposed. The canonical rest state. */
  grid: (i, g) => ({
    x: g.cx(i), y: g.cy(i), sx: 1, sy: 1, o: 0.5, rot: 0,
  }),

  /* A fragmented system: same cells, no shared rules. */
  scattered: (i, g) => {
    const a = g.rand(i);
    const b = g.rand(i + 101);
    const c = g.rand(i + 977);
    return {
      x: g.cx(i) + (a - 0.5) * g.cw * 1.9,
      y: g.cy(i) + (b - 0.5) * g.ch * 1.9,
      sx: 0.3 + c * 1.6,
      sy: 0.3 + a * 1.6,
      o: 0.1 + b * 0.32,
      rot: (c - 0.5) * 44,
    };
  },

  /* Rows of segments: the data table that most of the work lives in. */
  table: (i, g) => {
    const col = i % g.cols;
    const row = Math.floor(i / g.cols);
    return {
      x: g.cx(i), y: (row + 0.5) * g.ch,
      sx: col % 5 === 0 ? 2.8 : 1.5,
      sy: 0.32,
      o: row % 2 ? 0.28 : 0.46,
      rot: 0,
    };
  },

  /* Components: the cells converge into a sheet of discrete blocks.
     Every cell in a block lands on the same point at the same size, and the
     overlapping alpha builds a solid card, so the state reads as named parts
     rather than as a smear of translucent bands. */
  stack: (i, g) => {
    const col = i % g.cols;
    const row = Math.floor(i / g.cols);
    const bx = Math.min(2, Math.floor(col / Math.ceil(g.cols / 3)));
    const by = Math.min(1, Math.floor(row / Math.ceil(g.rows / 2)));
    const bw = g.w / 3;
    const bh = g.h / 2;
    return {
      // A small per-row offset keeps it reading as stacked cards, not one slab.
      x: (bx + 0.5) * bw + (row % 3) * 7,
      y: (by + 0.5) * bh + (col % 2) * 5,
      sx: (bw * 0.68) / g.cell,
      sy: (bh * 0.52) / g.cell,
      o: 0.07,
      rot: 0,
    };
  },

  /* The spacing ramp, straight out of the token system. */
  scale: (i, g) => {
    const col = i % g.cols;
    const row = Math.floor(i / g.cols);
    return {
      x: g.cx(i),
      y: (row + 0.5) * g.ch,
      sx: 0.25 + (col / g.cols) * 3.4,
      sy: 0.55,
      o: 0.22 + (col / g.cols) * 0.34,
      rot: 0,
    };
  },

  /* Resolved. */
  line: (i, g) => ({
    x: g.cx(i), y: g.h / 2, sx: 1.3, sy: 0.11, o: 0.32, rot: 0,
  }),
};

export default function Lattice({
  state = 'grid',
  cols = 20,
  rows = 10,
  parallax = false,
  className = '',
  seed = 7,
  // Larger cells turn the motif from a background texture into an object you
  // look at. The hero uses this; ambient instances keep the default.
  cell = DEFAULT_CELL,
}) {
  const groupRef = useRef(null);
  const cellRefs = useRef([]);

  const geom = useMemo(() => {
    const w = cols * UNIT;
    const h = rows * UNIT;
    const cw = UNIT;
    const ch = UNIT;
    const rng = mulberry32(seed);
    // Pre-draw the sequence once so rand(i) is stable and index-addressable.
    const table = Array.from({ length: cols * rows + 1200 }, () => rng());
    return {
      cols, rows, cw, ch, cell, w, h,
      cx: (i) => ((i % cols) + 0.5) * cw,
      cy: (i) => (Math.floor(i / cols) + 0.5) * ch,
      rand: (i) => table[i % table.length],
    };
  }, [cols, rows, seed, cell]);

  const count = cols * rows;

  /* Accent cells mark the resolved parts of the system. A prime stride keeps
     them from lining up into a visible secondary pattern. */
  const accents = useMemo(() => {
    const s = new Set();
    for (let i = 3; i < count; i += 17) s.add(i);
    return s;
  }, [count]);

  useEffect(() => {
    const cells = cellRefs.current.filter(Boolean);
    if (!cells.length) return undefined;

    const layout = LAYOUTS[state] ?? LAYOUTS.grid;
    const reduced = prefersReducedMotion();

    const ctx = gsap.context(() => {
      cells.forEach((node, i) => {
        const t = layout(i, geom);
        gsap.to(node, {
          x: t.x, y: t.y,
          scaleX: t.sx, scaleY: t.sy,
          rotation: t.rot,
          opacity: t.o,
          duration: reduced ? 0 : 1.1,
          ease: EASE.expo,
          // Diagonal sweep: the system resolves from one corner rather than
          // all at once, which reads as sequence instead of a flash.
          delay: reduced ? 0 : ((i % geom.cols) + Math.floor(i / geom.cols)) * 0.012,
          overwrite: 'auto',
        });
      });
    });

    return () => ctx.revert();
  }, [state, geom]);

  /* Cursor response, hero only. Translating the whole group keeps this to a
     single composited transform rather than N animations. */
  useEffect(() => {
    if (!parallax || !hasFinePointer() || prefersReducedMotion()) return undefined;
    const group = groupRef.current;
    if (!group) return undefined;

    const xTo = gsap.quickTo(group, 'x', { duration: 0.9, ease: 'power3' });
    const yTo = gsap.quickTo(group, 'y', { duration: 0.9, ease: 'power3' });

    const onMove = (e) => {
      const dx = (e.clientX / window.innerWidth - 0.5) * 26;
      const dy = (e.clientY / window.innerHeight - 0.5) * 18;
      xTo(dx);
      yTo(dy);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, [parallax]);

  return (
    <svg
      className={className}
      viewBox={`0 0 ${geom.w} ${geom.h}`}
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
    >
      <g ref={groupRef}>
        {Array.from({ length: count }, (_, i) => {
          const t = LAYOUTS.grid(i, geom);
          return (
            <rect
              key={i}
              ref={(el) => { cellRefs.current[i] = el; }}
              x={-cell / 2}
              y={-cell / 2}
              width={cell}
              height={cell}
              rx={Math.max(1.5, cell * 0.14)}
              fill={accents.has(i) ? 'var(--lattice-active)' : 'var(--lattice-idle)'}
              opacity={t.o}
              style={{ transform: `translate(${t.x}px, ${t.y}px)` }}
            />
          );
        })}
      </g>
    </svg>
  );
}
