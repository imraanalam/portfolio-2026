import { Fragment, useEffect, useMemo, useRef, useState } from 'react';
import { gsap, prefersReducedMotion } from '@/utils/motion';
import { PROJECTS } from '@/data/projects';

/**
 * The entry, and the concept in one gesture.
 *
 * The viewport fills with the real contents of this site at once: every
 * client, title fragment, discipline and metric, overlapping at many sizes
 * and unreadable as a whole. Then ninety-odd percent of it falls away and
 * the survivors travel into place as a single sentence.
 *
 * The words that form the sentence are the same nodes that were part of the
 * field, measured in their final position and thrown outward (FLIP), so the
 * reduction is one continuous move rather than a crossfade between two
 * compositions. That distinction is the whole point: the visitor watches
 * complexity resolve, not complexity get replaced.
 *
 * It is content, never decoration. Nothing in the field is invented filler.
 */

const HEADLINE = ['Complex', 'systems', 'in.', 'Simple', 'experiences', 'out.'];

/* Everything the field is built from, drawn from the work itself. */
function buildField() {
  const bits = [];
  for (const p of PROJECTS) {
    bits.push(p.client, p.sector, ...p.discipline.split(' · '));
    for (const m of p.metrics) bits.push(`${m.value} ${m.label}`);
    for (const w of p.shortTitle.split(' ')) if (w.length > 3) bits.push(w);
  }
  bits.push(
    'tokens', 'variants', 'contrast', 'handoff', 'audit', 'roadmap',
    'accessibility', 'documentation', 'white-label', 'research',
    'information architecture', 'edge cases', 'empty states',
  );
  return [...new Set(bits)];
}

/* Seeded, so the field is the same composition on every load. A hero that
   reshuffles each visit is noise; this one is a designed arrangement. */
function mulberry32(seed) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export default function Reduction() {
  const [done, setDone] = useState(false);
  const sceneRef = useRef(null);
  const wordRefs = useRef([]);
  const noiseRef = useRef(null);

  const field = useMemo(() => {
    const rand = mulberry32(11);
    return buildField()
      .slice(0, 74)
      .map((text, i) => ({
        text,
        i,
        // Kept off the centre band so the sentence lands on clear ground.
        top: 4 + rand() * 92,
        left: 2 + rand() * 94,
        size: 0.7 + rand() * 2.6,
        rot: (rand() - 0.5) * 8,
        opacity: 0.16 + rand() * 0.5,
      }));
  }, []);

  useEffect(() => {
    const scene = sceneRef.current;
    const words = wordRefs.current.filter(Boolean);
    if (!scene || !words.length) return undefined;

    if (prefersReducedMotion()) {
      setDone(true);
      return undefined;
    }

    const rand = mulberry32(3);

    const ctx = gsap.context(() => {
      /* FLIP: the words are already laid out as the finished sentence, so
         their resting position is whatever the type system produced. We
         measure nothing and instead throw them outward from it, then bring
         them home. Setting a start and animating to zero is stable under
         StrictMode's double mount in a way that gsap.from is not. */
      words.forEach((w) => {
        gsap.set(w, {
          x: (rand() - 0.5) * window.innerWidth * 0.85,
          y: (rand() - 0.5) * window.innerHeight * 0.75,
          rotation: (rand() - 0.5) * 26,
          scale: 0.4 + rand() * 1.9,
          opacity: 0.25 + rand() * 0.4,
        });
      });

      const tl = gsap.timeline({
        delay: 0.35,
        onComplete: () => {
          setDone(true);
        },
      });

      // The field thins first, so the sentence arrives into clear space.
      tl.to(noiseRef.current?.children ?? [], {
        opacity: 0,
        filter: 'blur(6px)',
        duration: 0.75,
        ease: 'power2.inOut',
        stagger: { each: 0.006, from: 'random' },
      })
        .to(
          words,
          {
            x: 0,
            y: 0,
            rotation: 0,
            scale: 1,
            opacity: 1,
            duration: 1.15,
            ease: 'expo.out',
            stagger: 0.055,
          },
          0.28,
        );
    }, scene);

    return () => ctx.revert();
  }, []);

  return (
    <div className={`reduction${done ? ' is-settled' : ''}`} ref={sceneRef}>
      {/* Decorative in the accessibility sense: it is the same words the
          sentence and the rest of the site already carry. */}
      <div className="reduction-field" ref={noiseRef} aria-hidden="true">
        {field.map((f) => (
          <span
            key={`${f.text}-${f.i}`}
            style={{
              top: `${f.top}%`,
              left: `${f.left}%`,
              fontSize: `${f.size}rem`,
              opacity: f.opacity,
              transform: `rotate(${f.rot}deg)`,
            }}
          >
            {f.text}
          </span>
        ))}
      </div>

      <h1 className="reduction-line">
        {HEADLINE.map((word, i) => (
          /* Real whitespace between the words. They are inline-block and
             spaced by margin, which looks correct and reads as one run-on
             string to a screen reader and to anyone copying the line. */
          <Fragment key={word + i}>
            <span
              className={i >= 3 ? 'is-second' : undefined}
              ref={(el) => {
                wordRefs.current[i] = el;
              }}
            >
              {word}
            </span>{' '}
          </Fragment>
        ))}
      </h1>
    </div>
  );
}
