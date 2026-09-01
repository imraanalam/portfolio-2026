import Layout from '@/components/Layout';
import Rail from '@/components/Rail';
import { SITE } from '@/data/site';
import { EXPERIENCE, EDUCATION, CERTIFICATIONS, TOOLBOX } from '@/data/experience';
import { useSplitReveal } from '@/hooks/useReveal';
import { AtLeast } from '@/hooks/useDensity';

const PRINCIPLES = [
  {
    k: 'Discover the problem before solving it',
    v: 'Most briefs arrive already framed, and the framing is usually the thing that is wrong. Petsworld asked for a better storefront and shipped a product organised around repeat purchase, because that was the behaviour the research found. Nobody offered that as an option.',
    tag: 'Petsworld',
  },
  {
    k: 'Design the structure, not the screen',
    v: 'One Kanban card serving six business objects survives a reorganisation. Six cards that look alike on launch day do not. The structural decision is almost always the expensive one to get wrong.',
    tag: 'Shipeezi',
  },
  {
    k: 'Treat cognitive load as a feature',
    v: 'If the interface can never present an invalid combination, most errors stop being possible rather than being caught. That is a better place to solve them, and it is why I reach for information architecture before validation.',
    tag: 'Advanced filter',
  },
  {
    k: 'Make the failure state legible',
    v: 'Enterprise software fails in front of people already under pressure. An admin changing a permission mid-incident sets the constraint, not the calm afternoon.',
    tag: 'Kaiser Permanente',
  },
  {
    k: 'Say what was measured, and what was not',
    v: 'Outcome claims without a method are decoration. Where a baseline exists I cite it. Where nobody instrumented the before, I say so, because an honest mechanism is worth more than a number invented afterwards.',
    tag: 'Throughout',
  },
];

const SECTIONS = [
  { id: 'bio', label: 'Bio' },
  { id: 'principles', label: 'How I work' },
  { id: 'psychology', label: 'Psychology' },
  { id: 'experience', label: 'Experience' },
  { id: 'credentials', label: 'Credentials' },
];

export default function About() {
  const h = useSplitReveal();

  return (
    <Layout current="about">
      <Rail sections={SECTIONS} />

      <div className="wrap">
        <section className="doc-section" id="bio">
          <p className="doc-num">
            <b>§ 01</b> &nbsp;Bio
          </p>
          <h1 className="doc-h" data-split ref={h}>
            Solving <em>the right problem</em>
          </h1>
          <p className="doc-lead">
            I design enterprise, B2B and SaaS products, and the systems underneath
            them. The interesting part is rarely the screen.
          </p>

          <div className="doc-split">
            <h2 className="doc-split-h">Now</h2>
            <div>
              <p>
                {SITE.current.title} at {SITE.current.company}, leading UX for a
                supply chain risk and compliance platform used by 150+ global
                enterprises, including retrieval-augmented workflows, AI agents and
                data exploration tools.
              </p>
              <AtLeast level="standard">
                <p>
                  Before that: rebuilding Shipeezi&rsquo;s logistics platform and its
                  multi-brand design system, five enterprise engagements at Skillnet,
                  and seven years running my own studio, where 150+ websites and
                  18,000+ template sales taught me more about shipping than any
                  process document has.
                </p>
              </AtLeast>
            </div>
          </div>

          <table className="doc-data">
            <tbody>
              <tr>
                <td>Based</td>
                <td className="dim">{SITE.location}</td>
              </tr>
              <tr>
                <td>Focus</td>
                <td className="dim">Design systems, complex data interfaces</td>
              </tr>
              <tr>
                <td>Status</td>
                <td className="dim">{SITE.availability}</td>
              </tr>
            </tbody>
          </table>
        </section>

        <section className="doc-section" id="principles">
          <p className="doc-num">
            <b>§ 02</b> &nbsp;How I work
          </p>
          <h2 className="doc-h">
            Five things I keep <em>being right about.</em>
          </h2>

          <ol className="doc-list">
            {PRINCIPLES.map((p, i) => (
              <li key={p.k}>
                <span className="doc-list-n">{String(i + 1).padStart(2, '0')}</span>
                <span>
                  <span className="doc-list-k">{p.k}</span>
                  <span className="doc-list-tag">Seen in: {p.tag}</span>
                </span>
                <AtLeast level="standard">
                  <p className="doc-list-v">{p.v}</p>
                </AtLeast>
              </li>
            ))}
          </ol>
        </section>

        <AtLeast level="standard">
          <section className="doc-section" id="psychology">
            <p className="doc-num">
              <b>§ 03</b> &nbsp;Why the psychology
            </p>
            <h2 className="doc-h">
              Design is about people <em>before</em> it is about interfaces.
            </h2>
            <p className="doc-lead">
              A masters in psychology is not why I can draw a screen. It is why I
              reach for information architecture before validation. Most interface
              errors are structural: someone was offered a choice that should not
              have existed.
            </p>

            <AtLeast level="full">
              <div className="doc-split">
                <h3 className="doc-split-h">Where it actually shows up</h3>
                <div>
                  <p>
                    Ordering a filter row so the column picks the operator, which
                    makes an invalid query unbuildable rather than merely rejected.
                  </p>
                  <p>
                    Giving a component one property instead of twelve, so nobody has
                    to hold a model of it in their head to use it correctly.
                  </p>
                  <p>
                    Deciding what an operator under incident pressure can reasonably
                    be asked to notice, and designing for that rather than for the
                    calm demo.
                  </p>
                </div>
              </div>
            </AtLeast>
          </section>
        </AtLeast>

        <section className="doc-section" id="experience">
          <p className="doc-num">
            <b>§ 04</b> &nbsp;Experience
          </p>
          <h2 className="doc-h">The route here</h2>

          <ol className="doc-list">
            {EXPERIENCE.map((r) => (
              <li key={r.company + r.period}>
                <span className="doc-list-n">{r.period}</span>
                <span>
                  <span className="doc-list-k">{r.company}</span>
                  <span className="doc-list-tag">{r.title}</span>
                </span>
                <span>
                  <p className="doc-list-v">{r.note}</p>
                  <AtLeast level="standard">
                    <p className="doc-list-v">{r.contribution}</p>
                  </AtLeast>
                </span>
              </li>
            ))}
          </ol>
        </section>

        <AtLeast level="standard">
          <section className="doc-section" id="credentials">
            <p className="doc-num">
              <b>§ 05</b> &nbsp;Credentials
            </p>
            <h2 className="doc-h">Education and tools</h2>

            <table className="doc-data">
              <thead>
                <tr>
                  <th scope="col">Qualification</th>
                  <th scope="col">Institution</th>
                  <th scope="col">Years</th>
                </tr>
              </thead>
              <tbody>
                {EDUCATION.map((e) => (
                  <tr key={e.title}>
                    <td>{e.title}</td>
                    <td className="dim">{e.place}</td>
                    <td className="dim">{e.period}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <AtLeast level="full">
              <table className="doc-data">
                <thead>
                  <tr>
                    <th scope="col">Certification</th>
                    <th scope="col">Issuer</th>
                  </tr>
                </thead>
                <tbody>
                  {CERTIFICATIONS.map((c) => (
                    <tr key={c.title}>
                      <td>{c.title}</td>
                      <td className="dim">{c.issuer}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </AtLeast>

            <p className="doc-lead" style={{ marginTop: '2rem' }}>
              {TOOLBOX.join(' · ')}
            </p>
          </section>
        </AtLeast>
      </div>
    </Layout>
  );
}
