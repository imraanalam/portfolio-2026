import { useRef } from 'react';
import { PROJECTS } from '@/data/projects';
import { useReveal, useSplitReveal } from '@/hooks/useReveal';
import { gsap, prefersReducedMotion } from '@/utils/motion';
import { useEffect } from 'react';

/**
 * Each project is a chapter, not a card. Composition alternates side and
 * proportion so the eye never settles into a repeating rhythm, while the
 * shared parts (index numeral, meta row, argument, metrics) keep it a system
 * rather than six one-offs.
 */
function ProjectChapter({ project, i }) {
  const titleRef = useSplitReveal();
  const bodyRef = useReveal('stagger');
  const figureRef = useRef(null);

  // A slow counter-scroll on the image. Enough to feel alive, not enough to
  // detach the image from the text it belongs to.
  useEffect(() => {
    const fig = figureRef.current;
    if (!fig || prefersReducedMotion()) return undefined;
    const img = fig.querySelector('img');
    if (!img) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        img,
        { yPercent: -4 },
        {
          yPercent: 4,
          ease: 'none',
          scrollTrigger: {
            trigger: fig,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        },
      );
    }, fig);

    return () => ctx.revert();
  }, []);

  const flipped = i % 2 === 1;

  return (
    <article className={`chapter${flipped ? ' is-flipped' : ''} is-${project.accent}`}>
      <a className="chapter-link" href={project.href} data-cursor="View case" aria-label={`${project.client}: ${project.title}`} />

      <div className="chapter-text">
        <p className="chapter-index t-serif" aria-hidden="true">
          {project.index}
        </p>

        <p className="t-meta chapter-meta">
          <span>{project.client}</span>
          <span>{project.year}</span>
          <span>{project.sector}</span>
        </p>

        <h3 className="chapter-title" data-split ref={titleRef}>
          {project.title}
        </h3>

        <div className="chapter-body" ref={bodyRef}>
          <p className="chapter-argument">{project.argument}</p>

          <dl className="chapter-metrics">
            {project.metrics.map((m) => (
              <div key={m.label}>
                <dt className="t-meta">{m.label}</dt>
                <dd>{m.value}</dd>
              </div>
            ))}
          </dl>

          <span className="chapter-cta">
            Read the case study <span aria-hidden="true">&rarr;</span>
          </span>
        </div>
      </div>

      <figure className="chapter-figure" ref={figureRef}>
        <img src={project.image} alt={project.imageAlt} loading="lazy" decoding="async" />
      </figure>
    </article>
  );
}

export default function WorkIndex() {
  const headingRef = useSplitReveal();
  const introRef = useReveal('rise');

  return (
    <section className="work-index" id="work">
      <div className="wrap">
        <header className="section-head">
          <p className="t-meta">Selected work · {PROJECTS.length} projects</p>
          <h2 className="t-h1 section-head-title" data-split ref={headingRef}>
            Six systems that
            <br />
            got too complex.
          </h2>
          <p className="t-lede section-head-lede" ref={introRef}>
            Each of these started as a product people could look at but not
            operate. What follows is the decision that changed that, and what
            it cost.
          </p>
        </header>

        <div className="chapters">
          {PROJECTS.map((p, i) => (
            <ProjectChapter key={p.slug} project={p} i={i} />
          ))}
        </div>

        <a className="work-all" href="/work/" data-cursor="Index">
          Every project, one page <span aria-hidden="true">&rarr;</span>
        </a>
      </div>
    </section>
  );
}
