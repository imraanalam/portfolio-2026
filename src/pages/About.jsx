import Layout from '@/components/Layout';
import Lattice from '@/components/Lattice';
import { SITE } from '@/data/site';
import { EXPERIENCE, EDUCATION, CERTIFICATIONS, TOOLBOX } from '@/data/experience';
import { useSplitReveal, useReveal } from '@/hooks/useReveal';

function Timeline() {
  const ref = useReveal('stagger');
  return (
    <ol className="timeline" ref={ref}>
      {EXPERIENCE.map((role) => (
        <li key={role.company + role.period} className="timeline-item">
          <span className="timeline-period t-meta">{role.period}</span>
          <div className="timeline-body">
            <h3 className="timeline-company">{role.company}</h3>
            <p className="timeline-role">{role.title}</p>
            <p className="timeline-note">{role.note}</p>
            {role.contribution && (
              <p className="timeline-contribution">{role.contribution}</p>
            )}
          </div>
        </li>
      ))}
    </ol>
  );
}

export default function About() {
  const headingRef = useSplitReveal();
  const bioRef = useReveal('stagger');
  const psychRef = useSplitReveal();

  return (
    <Layout current="about">
      <section className="page-head">
        <div className="page-head-lattice" aria-hidden="true">
          <Lattice state="stack" cols={18} rows={9} className="lattice" seed={5} />
        </div>
        <div className="wrap">
          <p className="t-meta">About</p>
          <h1 className="t-display page-head-title" data-split ref={headingRef}>
            Designer.
            <br />
            Systems thinker.
            <br />
            <em className="t-serif page-head-em">Problem chooser.</em>
          </h1>
        </div>
      </section>

      <section className="about-bio">
        <div className="wrap about-bio-grid">
          <div className="about-bio-text" ref={bioRef}>
            <p className="t-lede">
              I design enterprise, B2B and SaaS products, and the systems
              underneath them. The interesting part is rarely the screen.
            </p>
            <p>
              I&rsquo;ve worked across PLM, supply chain, logistics, healthcare and
              eCommerce, leading design from discovery and research through
              prototyping, validation and delivery. Currently{' '}
              {SITE.current.title} at {SITE.current.company}, leading UX for a
              supply chain risk and compliance platform used by 150+ global
              enterprises, including retrieval-augmented workflows, AI agents and
              data exploration tools.
            </p>
            <p>
              Before that: rebuilding Shipeezi&rsquo;s logistics platform and its
              multi-brand design system, five enterprise engagements at Skillnet,
              and seven years running my own studio, where 150+ websites and
              18,000+ template sales taught me more about shipping than any
              process document has.
            </p>
          </div>

          <aside className="about-facts">
            <dl>
              <div>
                <dt className="t-meta">Based</dt>
                <dd>{SITE.location}</dd>
              </div>
              <div>
                <dt className="t-meta">Now</dt>
                <dd>
                  {SITE.current.title}, {SITE.current.company}
                </dd>
              </div>
              <div>
                <dt className="t-meta">Focus</dt>
                <dd>Design systems, complex data interfaces</dd>
              </div>
              <div>
                <dt className="t-meta">Status</dt>
                <dd>{SITE.availability}</dd>
              </div>
            </dl>
          </aside>
        </div>
      </section>

      {/* Psychology framed as a working method, not a credential. */}
      <section className="psych">
        <div className="wrap">
          <p className="t-meta">Why the psychology</p>
          <h2 className="t-h1 psych-heading" data-split ref={psychRef}>
            Design is about people
            <br />
            before it is about interfaces.
          </h2>
          <div className="psych-grid">
            <p>
              A masters in psychology is not why I can draw a screen. It is why I
              reach for information architecture before I reach for validation.
              Most interface errors are structural: people were offered a choice
              that should not have existed.
            </p>
            <p>
              It shows up in specific places. Ordering a filter row so the column
              picks the operator, which makes an invalid query unbuildable. Giving
              a component one property instead of twelve, so nobody has to hold a
              model of it in their head. Deciding what an operator under incident
              pressure can actually be asked to notice.
            </p>
          </div>
        </div>
      </section>

      <section className="experience" id="experience">
        <div className="wrap">
          <p className="t-meta">Experience</p>
          <h2 className="t-h1 section-head-title">The route here</h2>
          <Timeline />
        </div>
      </section>

      <section className="credentials">
        <div className="wrap credentials-grid">
          <div>
            <p className="t-meta">Education</p>
            <ul className="cred-list">
              {EDUCATION.map((e) => (
                <li key={e.title}>
                  <strong>{e.title}</strong>
                  <span>{e.place}</span>
                  <span className="t-meta">{e.period}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="t-meta">Certifications</p>
            <ul className="cred-list">
              {CERTIFICATIONS.map((c) => (
                <li key={c.title}>
                  <strong>{c.title}</strong>
                  <span>{c.issuer}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="t-meta">Toolbox</p>
            <ul className="tool-list">
              {TOOLBOX.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </Layout>
  );
}
