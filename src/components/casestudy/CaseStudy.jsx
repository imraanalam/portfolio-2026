import Layout from '@/components/Layout';
import Lattice from '@/components/Lattice';
import { getNext } from '@/data/projects';
import { useSplitReveal, useReveal } from '@/hooks/useReveal';
import { useDensity } from '@/hooks/useDensity';
import DensityControl from '@/components/DensityControl';

/**
 * Editorial case study primitives.
 *
 * The layout supplies rhythm, not sameness: every project uses the same
 * building blocks but composes them differently, so no two case studies read
 * as the same template with the nouns swapped.
 */

export function CSHero({ project }) {
  const titleRef = useSplitReveal();
  const ledeRef = useReveal('rise');
  const metaRef = useReveal('stagger');

  return (
    <section className="cs-hero">
      <div className="cs-hero-lattice" aria-hidden="true">
        <Lattice state="stack" autoFit className="lattice" seed={11} />
      </div>
      <div className="wrap">
        <p className="t-meta">
          <a className="cs-back" href="/work/">
            Work
          </a>{' '}
          · {project.index} of 06 · {project.year}
        </p>

        <div className="cs-hero-lever">
          <DensityControl compact />
        </div>

        <h1 className="cs-hero-title" data-split ref={titleRef}>
          {project.title}
        </h1>

        <p className="t-lede cs-hero-lede" ref={ledeRef}>
          {project.argument}
        </p>

        <dl className="cs-hero-meta" ref={metaRef}>
          <div>
            <dt className="t-meta">Role</dt>
            <dd>{project.role}</dd>
          </div>
          <div>
            <dt className="t-meta">Duration</dt>
            <dd>{project.duration}</dd>
          </div>
          <div>
            <dt className="t-meta">Sector</dt>
            <dd>{project.sector}</dd>
          </div>
          <div>
            <dt className="t-meta">Discipline</dt>
            <dd>{project.discipline}</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}

/** Orientation: what this is, in one paragraph, plus context / objective / role. */
export function CSIntro({ lead, then, context, objective, role }) {
  const ref = useReveal('stagger');
  return (
    <section className="cs-intro">
      <div className="wrap">
        <p className="cs-lead">{lead}</p>
        {then && <p className="cs-lead cs-lead-muted">{then}</p>}
        <div className="cs-intro-grid" ref={ref}>
          <div>
            <p className="t-meta">Context</p>
            <p>{context}</p>
          </div>
          <div>
            <p className="t-meta">My objective</p>
            <p>{objective}</p>
          </div>
          <div>
            <p className="t-meta">My role</p>
            <p>{role}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function CSSection({ kicker, title, lead, children, tone = 'default', level = 'terse' }) {
  const titleRef = useSplitReveal();
  const { atLeast } = useDensity();
  if (!atLeast(level)) return null;
  return (
    <section className={`cs-section is-${tone}`}>
      <div className="wrap">
        {kicker && <p className="t-meta">{kicker}</p>}
        {title && (
          <h2 className="cs-section-title" data-split ref={titleRef}>
            {title}
          </h2>
        )}
        {lead && <p className="cs-lead">{lead}</p>}
        {children}
      </div>
    </section>
  );
}

export function CSCards({ items, columns = 3, level = 'terse' }) {
  const ref = useReveal('stagger');
  const { atLeast } = useDensity();
  if (!atLeast(level)) return null;
  return (
    <div className={`cs-cards is-${columns}`} ref={ref}>
      {items.map((item) => (
        <article key={item.title} className="cs-card">
          <h3>{item.title}</h3>
          {item.role && <span className="cs-card-role t-meta">{item.role}</span>}
          {(Array.isArray(item.body) ? item.body : [item.body]).map((p) => (
            <p key={p}>{p}</p>
          ))}
        </article>
      ))}
    </div>
  );
}

export function CSFigure({ src, alt, caption, wide = false, level = 'standard' }) {
  const ref = useReveal('pop');
  const { atLeast } = useDensity();
  // An artefact is evidence for a claim. At terse the claim stands alone.
  if (!atLeast(level)) return null;
  return (
    <figure className={`cs-figure${wide ? ' is-wide' : ''}`} ref={ref}>
      <img src={src} alt={alt} loading="lazy" decoding="async" />
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

/**
 * Caveats, acknowledgements and the honest cost of a decision. Reference
 * material rather than argument, so it belongs at full: a reader skimming
 * for the decision does not need it, and a reader assessing rigour does.
 */
export function CSAside({ children, level = 'full' }) {
  const ref = useReveal('rise');
  const { atLeast } = useDensity();
  if (!atLeast(level)) return null;
  return (
    <p className="cs-aside" ref={ref}>
      {children}
    </p>
  );
}

export function CSCallout({ children }) {
  const ref = useReveal('rise');
  return (
    <aside className="cs-callout" ref={ref}>
      <p>{children}</p>
    </aside>
  );
}

/** Two columns: a claim on the left, the reasoning on the right. */
export function CSSplit({ title, children, level = 'standard' }) {
  const titleRef = useSplitReveal();
  const { atLeast } = useDensity();
  if (!atLeast(level)) return null;
  return (
    <div className="cs-split">
      <h3 className="cs-split-title" data-split ref={titleRef}>
        {title}
      </h3>
      <div className="cs-split-body">{children}</div>
    </div>
  );
}

/**
 * A working piece of the product, embedded in the argument that produced it.
 *
 * Deliberately labelled and framed rather than dropped in bare: an
 * interactive widget with no stated question reads as a toy, and the point
 * is that the reader can verify the claim the paragraph above just made.
 */
export function CSDemo({ title, note, children, level = 'standard' }) {
  const ref = useReveal('rise');
  const { atLeast } = useDensity();
  if (!atLeast(level)) return null;
  return (
    <section className="cs-demo" ref={ref}>
      <header>
        <p className="t-meta">Interactive</p>
        <h3>{title}</h3>
        {note && <p className="cs-demo-note">{note}</p>}
      </header>
      <div className="cs-demo-stage">{children}</div>
    </section>
  );
}

export function CSTable({ head, rows, level = 'full' }) {
  const ref = useReveal('rise');
  const { atLeast } = useDensity();
  // Reference material: it belongs at full unless a page says otherwise.
  if (!atLeast(level)) return null;
  return (
    <div className="cs-table" ref={ref}>
      <table>
        <thead>
          <tr>
            {head.map((h) => (
              <th key={h} scope="col">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r[0]}>
              {r.map((cell, i) => (
                <td key={i} className={i === 0 ? 'is-tag' : undefined}>
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Named sub-metrics. Countable facts only; caveats live in the prose. */
export function CSMetrics({ items }) {
  const ref = useReveal('stagger');
  return (
    <div className="cs-metrics" ref={ref}>
      {items.map((m) => (
        <div key={m.label} className="cs-metric">
          <h3>{m.label}</h3>
          <p>{m.body}</p>
        </div>
      ))}
    </div>
  );
}

export function CSQuote({ children, cite }) {
  const ref = useReveal('rise');
  return (
    <blockquote className="cs-quote" ref={ref}>
      <p>{children}</p>
      <footer className="t-meta">{cite}</footer>
    </blockquote>
  );
}

export function CSNext({ slug }) {
  const next = getNext(slug);
  return (
    <a className="cs-next" href={next.href} data-cursor="Next case">
      <span className="t-meta">Next case study · {next.index} of 06</span>
      <span className="cs-next-title">
        {next.client}: {next.title} <span aria-hidden="true">&rarr;</span>
      </span>
    </a>
  );
}

export default function CaseStudyPage({ project, children }) {
  return (
    <Layout current="work">
      <article className="cs">
        <CSHero project={project} />
        {children}
        <div className="wrap">
          <CSNext slug={project.slug} />
        </div>
      </article>
    </Layout>
  );
}
