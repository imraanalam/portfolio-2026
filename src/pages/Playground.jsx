import Layout from '@/components/Layout';
import Lattice from '@/components/Lattice';
import BrandRamp from '@/components/demos/BrandRamp';
import FilterBuilder from '@/components/demos/FilterBuilder';
import { useSplitReveal, useReveal } from '@/hooks/useReveal';

/**
 * Experiments, each pulled from a decision in a real case study. The rule
 * for this page: if it does not come from a problem I actually hit, it does
 * not go here. A playground of unrelated toys says less than three that
 * connect back to the work.
 */
function Experiment({ n, title, from, question, children }) {
  const titleRef = useSplitReveal();
  const bodyRef = useReveal('rise');

  return (
    <article className="experiment">
      <header className="experiment-head">
        <p className="t-meta">
          <span className="experiment-n">{n}</span> From: {from}
        </p>
        <h2 className="t-h2 experiment-title" data-split ref={titleRef}>
          {title}
        </h2>
        <p className="experiment-question" ref={bodyRef}>
          {question}
        </p>
      </header>
      <div className="experiment-stage">{children}</div>
    </article>
  );
}

export default function Playground() {
  const headingRef = useSplitReveal();
  const ledeRef = useReveal('rise');

  return (
    <Layout current="playground">
      <section className="page-head">
        <div className="page-head-lattice" aria-hidden="true">
          <Lattice state="scattered" cols={20} rows={10} className="lattice" seed={71} />
        </div>
        <div className="wrap">
          <p className="t-meta">Playground</p>
          <h1 className="t-display page-head-title" data-split ref={headingRef}>
            Things worth
            <br />
            <em className="t-serif page-head-em">poking at.</em>
          </h1>
          <p className="t-lede page-head-lede" ref={ledeRef}>
            Three interactions from the case studies, rebuilt so you can use
            them instead of reading about them. Each one is here because an
            argument in a case study is easier to feel than to describe.
          </p>
        </div>
      </section>

      <div className="experiments">
        <Experiment
          n="01"
          from="Shipeezi design system"
          title="One hex becomes a whole product"
          question="A tenant picks a brand colour and every surface downstream has to stay legible. Type a colour and watch which of the eleven steps can actually carry text."
        >
          <BrandRamp />
        </Experiment>

        <Experiment
          n="02"
          from="Shipeezi advanced filter"
          title="A query you cannot build wrong"
          question="The column decides the operator, and the operator decides the value control. Switch to a date or a status and watch the input change. Then try to add a fourth condition."
        >
          <FilterBuilder />
        </Experiment>

        <Experiment
          n="03"
          from="IKEA traceability"
          title="The lattice, in every state"
          question="The motif running through this site is one component with six named states. This is the whole vocabulary, side by side, which is the only honest way to show a system."
        >
          <LatticeStates />
        </Experiment>
      </div>
    </Layout>
  );
}

/* Shows the motif's full state vocabulary. A system is only demonstrated by
   its range, so all six are visible at once rather than cycling. */
function LatticeStates() {
  const states = [
    ['scattered', 'A fragmented system'],
    ['grid', 'Order imposed'],
    ['table', 'The data table'],
    ['stack', 'Components assembling'],
    ['scale', 'The spacing ramp'],
    ['line', 'Resolved'],
  ];

  return (
    <div className="lattice-states">
      {states.map(([state, label]) => (
        <figure key={state}>
          <div className="lattice-states-box">
            <Lattice state={state} cols={14} rows={7} className="lattice" seed={7} />
          </div>
          <figcaption>
            <code className="t-meta">{state}</code>
            <span className="t-caption">{label}</span>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
