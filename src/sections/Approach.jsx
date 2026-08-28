import { useState } from 'react';
import { useSplitReveal, useReveal } from '@/hooks/useReveal';

/**
 * How the work gets made. Framed as operating principles with a consequence
 * attached, because a principle nobody can act on is a slogan.
 *
 * The psychology background sits inside principle 03 rather than in a
 * qualifications list, which is where it actually shows up in the work.
 */
const PRINCIPLES = [
  {
    n: '01',
    title: 'Discover the problem before solving it',
    body: 'Most briefs arrive already framed, and the framing is usually the thing that is wrong. Petsworld asked for a better storefront and shipped a product organised around repeat purchase, because that was the behaviour the research actually found. Nobody offered that as an option.',
    proof: 'Petsworld',
  },
  {
    n: '02',
    title: 'Design the structure, not the screen',
    body: 'Products are ecosystems. One Kanban card serving six business objects survives a reorganisation; six cards that look alike on launch day do not. The structural decision is almost always the expensive one to get wrong.',
    proof: 'Shipeezi',
  },
  {
    n: '03',
    title: 'Treat cognitive load as a feature',
    body: 'A psychology masters is why I reach for information architecture before validation. If the interface can never present an invalid combination, most errors stop being possible rather than being caught, which is a better place to solve them.',
    proof: 'Shipeezi Advanced Filter',
  },
  {
    n: '04',
    title: 'Make the failure state legible',
    body: 'Enterprise software fails in front of people who are already under pressure. An admin changing a permission mid-incident, a coordinator with a truck waiting. Those moments set the constraint, not the calm ones.',
    proof: 'Kaiser Permanente',
  },
  {
    n: '05',
    title: 'Say what was measured, and what was not',
    body: 'Outcome claims without a method are decoration. Where a baseline exists I will cite it. Where nobody instrumented the before, I say so, because a number invented afterwards is worth less than an honest mechanism.',
    proof: 'Throughout',
  },
];

export default function Approach() {
  const headingRef = useSplitReveal();
  const listRef = useReveal('stagger');
  const [open, setOpen] = useState('01');

  return (
    <section className="approach" id="approach">
      <div className="wrap">
        <header className="section-head">
          <p className="t-meta">How I work</p>
          <h2 className="t-h1 section-head-title" data-split ref={headingRef}>
            Five things I keep
            <br />
            being right about.
          </h2>
        </header>

        <div className="principles" ref={listRef}>
          {PRINCIPLES.map((p) => {
            const isOpen = open === p.n;
            return (
              <div key={p.n} className={`principle${isOpen ? ' is-open' : ''}`}>
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`principle-${p.n}`}
                    onClick={() => setOpen(isOpen ? null : p.n)}
                  >
                    <span className="t-meta principle-n">{p.n}</span>
                    <span className="principle-title">{p.title}</span>
                    <span className="principle-mark" aria-hidden="true" />
                  </button>
                </h3>
                <div id={`principle-${p.n}`} className="principle-panel" hidden={!isOpen}>
                  <p>{p.body}</p>
                  <p className="t-meta">Seen in: {p.proof}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
