import { useEffect, useRef } from 'react';
import HeroLattice from '@/sections/HeroLattice';
import { SITE } from '@/data/site';
import { CLIENTS } from '@/data/experience';
import { gsap, EASE, prefersReducedMotion } from '@/utils/motion';

/**
 * Editorial split: the claim on the left, the motif as a specimen on the
 * right. Both columns sit on the site's shared container measure, so the
 * hero aligns with the header above it and every section below it.
 */
export default function Hero() {
  const sectionRef = useRef(null);
  const headlineRef = useRef(null);
  const restRef = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion()) return undefined;

    const ctx = gsap.context(() => {
      const lines = headlineRef.current.querySelectorAll('.hero-line > span');
      const rest = restRef.current.children;

      gsap.set(lines, { yPercent: 108 });
      gsap.set(rest, { opacity: 0, y: 16 });

      gsap
        .timeline({ delay: 0.15 })
        .to(lines, { yPercent: 0, duration: 0.95, stagger: 0.08, ease: EASE.out })
        .to(rest, { opacity: 1, y: 0, duration: 0.7, stagger: 0.09, ease: EASE.out }, '-=0.5');
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="hero" ref={sectionRef}>
      <div className="hero-grid">
        <div className="hero-copy">
          <p className="t-meta hero-kicker">
            {SITE.current.title} at {SITE.current.company}
          </p>

          <h1 className="hero-headline" ref={headlineRef}>
            <span className="hero-line"><span>Complex products,</span></span>
            <span className="hero-line hero-line-accent"><span>made obvious.</span></span>
          </h1>

          <div className="hero-rest" ref={restRef}>
            <p className="hero-who">
              I&rsquo;m {SITE.name}. I design products, experiences and design
              systems for Enterprise, B2B and SaaS products, where the hard part
              is never the screen, it&rsquo;s the structure underneath it.
            </p>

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

        <div className="hero-visual">
          <HeroLattice />
        </div>
      </div>

      {/* Full width beneath both columns: the client list is evidence for the
          whole hero, not a footnote to the left-hand copy. */}
      <div className="wrap hero-clients">
        <p className="t-meta">Worked on products for</p>
        <ul>
          {CLIENTS.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
