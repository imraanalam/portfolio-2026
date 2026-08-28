import { useEffect, useRef, useState } from 'react';
import Lattice from '@/components/Lattice';
import { SITE, DISCIPLINES } from '@/data/site';
import { gsap, EASE, prefersReducedMotion } from '@/utils/motion';

/**
 * The opening. It answers who / what / why-care before any scroll, and it
 * states the positioning as a claim rather than an introduction.
 *
 * The lattice behind it runs the concept in miniature: it enters scattered
 * and resolves to a grid as the headline lands, so the visitor watches a
 * fragmented system become an ordered one before reading the sentence that
 * says exactly that.
 */
export default function Hero() {
  const [latticeState, setLatticeState] = useState('scattered');
  const headlineRef = useRef(null);
  const restRef = useRef(null);

  useEffect(() => {
    const reduced = prefersReducedMotion();

    if (reduced) {
      setLatticeState('grid');
      gsap.set([headlineRef.current, restRef.current], { opacity: 1, y: 0 });
      return undefined;
    }

    const lines = headlineRef.current?.querySelectorAll('.hero-line span');
    const rest = restRef.current?.children;

    const tl = gsap.timeline({ delay: 0.15 });

    // Words arrive first. The first meaningful content must not wait on a
    // decorative intro, so this runs under a second in total.
    tl.from(lines, {
      yPercent: 108,
      duration: 0.9,
      stagger: 0.07,
      ease: EASE.out,
    })
      .to({}, { duration: 0.05, onComplete: () => setLatticeState('grid') }, 0.35)
      .from(
        rest,
        { opacity: 0, y: 16, duration: 0.7, stagger: 0.08, ease: EASE.out },
        '-=0.45',
      );

    return () => tl.kill();
  }, []);

  return (
    <section className="hero">
      <div className="hero-lattice" aria-hidden="true">
        <Lattice state={latticeState} cols={22} rows={12} parallax className="lattice" />
      </div>

      <div className="wrap hero-inner">
        <h1 className="hero-headline" ref={headlineRef}>
          <span className="hero-line"><span>Product design for</span></span>
          <span className="hero-line"><span>systems that got</span></span>
          <span className="hero-line hero-line-accent"><span>too complex</span></span>
          <span className="hero-line"><span>to use.</span></span>
        </h1>

        <div className="hero-rest" ref={restRef}>
          <p className="t-lede hero-lede">
            I&rsquo;m {SITE.name}, a {SITE.role.toLowerCase()} working on B2B and SaaS
            products where the hard part is not the screen, it&rsquo;s the structure
            underneath it. Currently {SITE.current.title} at {SITE.current.company}.
          </p>

          <ul className="hero-disciplines" aria-label="Areas of focus">
            {DISCIPLINES.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>

          <div className="hero-actions">
            <a className="btn btn-primary" href="/work/" data-cursor="View">
              See the work <span aria-hidden="true">&rarr;</span>
            </a>
            <span className="hero-status">
              <span className="hero-dot" aria-hidden="true" />
              {SITE.availability}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
