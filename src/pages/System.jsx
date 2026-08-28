import { useEffect, useState } from 'react';
import Layout from '@/components/Layout';
import Lattice from '@/components/Lattice';
import ComponentSpec from '@/components/system/ComponentSpec';
import SortableTable from '@/components/demos/SortableTable';
import { useSplitReveal, useReveal } from '@/hooks/useReveal';

/* The scales below are names only. Every value shown on this page is read
   from the live stylesheet at runtime, so the documentation cannot drift
   from the system: if a token changed, this page changes with it. */
const COLOUR_TOKENS = [
  '--bg', '--bg-raised', '--bg-sunken',
  '--fg', '--fg-muted', '--fg-subtle',
  '--rule', '--rule-strong', '--accent', '--accent-text',
];
const SPACING_TOKENS = [
  '--spacing-0_5', '--spacing-1', '--spacing-1_5', '--spacing-2', '--spacing-2_5',
  '--spacing-3', '--spacing-3_5', '--spacing-4', '--spacing-5', '--spacing-6',
  '--spacing-8', '--spacing-10', '--spacing-12', '--spacing-16',
];
const RADIUS_TOKENS = ['--radius-xs', '--radius-sm', '--radius-md', '--radius-lg', '--radius-full'];
const TYPE_STEPS = [
  { cls: 't-display', label: 'Display' },
  { cls: 't-h1', label: 'Heading 1' },
  { cls: 't-h2', label: 'Heading 2' },
  { cls: 't-h3', label: 'Heading 3' },
  { cls: 't-lede', label: 'Lede' },
  { cls: 't-body', label: 'Body' },
  { cls: 't-caption', label: 'Caption' },
  { cls: 't-meta', label: 'Meta' },
];

/** Reads token values from the document, re-reading when the theme flips. */
function useTokens(names) {
  const [values, setValues] = useState({});

  useEffect(() => {
    const read = () => {
      const cs = getComputedStyle(document.documentElement);
      setValues(Object.fromEntries(names.map((n) => [n, cs.getPropertyValue(n).trim()])));
    };
    read();

    const mo = new MutationObserver(read);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    mq.addEventListener('change', read);

    return () => {
      mo.disconnect();
      mq.removeEventListener('change', read);
    };
  }, [names]);

  return values;
}

function TypeSpecimen({ cls, label }) {
  const [size, setSize] = useState('');
  const ref = (el) => {
    if (el && !size) setSize(`${Math.round(parseFloat(getComputedStyle(el).fontSize))}px`);
  };
  return (
    <div className="type-row">
      <div className="type-meta">
        <span className="t-meta">{label}</span>
        <span className="t-meta type-size">{size}</span>
      </div>
      <p className={`${cls} type-sample`} ref={ref}>
        Complex systems, made obvious
      </p>
    </div>
  );
}

export default function System() {
  const headingRef = useSplitReveal();
  const ledeRef = useReveal('rise');
  const colours = useTokens(COLOUR_TOKENS);
  const spacing = useTokens(SPACING_TOKENS);
  const radii = useTokens(RADIUS_TOKENS);

  return (
    <Layout current="system">
      <section className="page-head">
        <div className="page-head-lattice" aria-hidden="true">
          <Lattice state="scale" cols={20} rows={9} className="lattice" seed={3} />
        </div>
        <div className="wrap">
          <p className="t-meta">Design system</p>
          <h1 className="t-display page-head-title" data-split ref={headingRef}>
            The system this
            <br />
            site runs on.
          </h1>
          <p className="t-lede page-head-lede" ref={ledeRef}>
            Not a screenshot of a component library. Every value below is read
            from the live stylesheet as you load the page, so this documentation
            cannot drift from the thing it documents. Change a token and this
            page changes with it.
          </p>
        </div>
      </section>

      {/* --- Colour ---------------------------------------------------- */}
      <section className="sys-section">
        <div className="wrap">
          <header className="sys-head">
            <h2 className="t-h2">Colour</h2>
            <p>
              A neutral spine and one accent. The accent has a functional role
              only: interactive state, focus, key metrics and resolved nodes in
              the lattice. It is never a decorative fill, which is what keeps it
              meaning something when it does appear.
            </p>
            <p>
              It carries two values because a fill and a label have different
              contrast requirements. On paper the accent passes as a background
              but fails AA as small text, so <code>--accent-text</code> is a
              darker cut of the same hue used wherever the accent colours words.
              Flip the theme and both re-resolve.
            </p>
          </header>

          <ul className="swatches">
            {COLOUR_TOKENS.map((t) => (
              <li key={t}>
                <span className="swatch" style={{ background: `var(${t})` }} />
                <code className="t-meta">{t}</code>
                <span className="t-meta swatch-value">{colours[t] || '—'}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* --- Type ------------------------------------------------------- */}
      <section className="sys-section">
        <div className="wrap">
          <header className="sys-head">
            <h2 className="t-h2">Type</h2>
            <p>
              Geist for everything structural, Instrument Serif italic for
              editorial accents only: project numerals and the one phrase per
              page that carries the argument. Two families, and the second one
              is rationed so it stays an accent.
            </p>
          </header>
          <div className="type-scale">
            {TYPE_STEPS.map((s) => (
              <TypeSpecimen key={s.cls} {...s} />
            ))}
          </div>
        </div>
      </section>

      {/* --- Spacing ---------------------------------------------------- */}
      <section className="sys-section">
        <div className="wrap">
          <header className="sys-head">
            <h2 className="t-h2">Spacing</h2>
            <p>
              A four-pixel base with half steps below 16. The half steps are the
              interesting part: dense data tables need 2px and 6px, and a scale
              that refuses to provide them makes people round. Rounding is how a
              table ends up misaligned by a pixel in six places, each one
              individually defensible.
            </p>
          </header>
          <ul className="ramp">
            {SPACING_TOKENS.map((t) => (
              <li key={t}>
                <span className="ramp-bar" style={{ width: `var(${t})` }} />
                <code className="t-meta">{t.replace('--spacing-', '')}</code>
                <span className="t-meta">{spacing[t] || '—'}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* --- Radius ----------------------------------------------------- */}
      <section className="sys-section">
        <div className="wrap">
          <header className="sys-head">
            <h2 className="t-h2">Radius</h2>
            <p>
              Five values, deliberately few. A scale large enough to express
              anything is a scale nobody memorises, and a scale nobody memorises
              gets bypassed. The constraint is the product.
            </p>
          </header>
          <ul className="radii">
            {RADIUS_TOKENS.map((t) => (
              <li key={t}>
                <span className="radius-box" style={{ borderRadius: `var(${t})` }} />
                <code className="t-meta">{t.replace('--radius-', '')}</code>
                <span className="t-meta">{radii[t] || '—'}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* --- The motif --------------------------------------------------- */}
      <section className="sys-section">
        <div className="wrap">
          <header className="sys-head">
            <h2 className="t-h2">The motif</h2>
            <p>
              The lattice running through this site is one component with six named
              states, not a decoration redrawn per page. A system is only demonstrated
              by its range, so the whole vocabulary is here at once rather than cycling.
              It is seeded, so it renders identically on every load: a motif that
              reshuffles each visit reads as noise rather than as a system.
            </p>
          </header>
          <LatticeStates />
        </div>
      </section>

      {/* --- Components -------------------------------------------------- */}
      <section className="sys-section">
        <div className="wrap">
          <header className="sys-head">
            <h2 className="t-h2">Components</h2>
            <p>
              Each one is the live component, with the four questions people
              actually ask about it. Decision comes first, because the common
              failure is not building a component wrong, it is reaching for the
              right one in the wrong place.
            </p>
          </header>

          <div className="specs">
            <ComponentSpec
              name="Button"
              summary="One action, three levels of emphasis."
              decision="Two variants and one icon size, not a matrix. Every extra variant is a decision an engineer has to make under time pressure, and they will make it by proximity to whatever is already imported."
              usage="Primary for the single most important action on a view, and never more than one per view. Secondary for everything else. If a screen seems to need two primaries, the screen is doing two jobs."
              a11y="Real button elements, so Enter and Space work without handlers, and disabled is the real attribute rather than a class, so assistive tech skips it. Focus ring is the accent at 2px with 3px offset, which clears the border radius. Disabled is signalled by three things at once, not by colour alone: the fill drops out, the border goes dashed, and the cursor changes."
              code="Rendered by .btn, .btn-primary and .btn-icon in app.css. Colours come from --fg, --bg and --accent, so the button re-themes with the page and is never given a hard-coded value."
            >
              <div className="stage-row">
                <button type="button" className="btn btn-primary">
                  Primary action
                </button>
                <button type="button" className="btn">
                  Secondary
                </button>
                <button type="button" className="btn" disabled>
                  Disabled
                </button>
              </div>
            </ComponentSpec>

            <ComponentSpec
              name="Data table"
              summary="Sortable, with the sort state announced rather than implied."
              decision="The whole column header is the control, not a separate sort icon. An icon-sized target beside a label means two things in one cell and only one of them is clickable, which people discover by clicking the wrong one."
              usage="For any set someone needs to compare rather than read. Numeric columns align right so digits line up by place value, which is the only alignment that makes a column of numbers scannable."
              a11y="aria-sort on the active header communicates state to screen readers, and the caption names the current sort. Sorting is a button inside th, so it is reachable and operable by keyboard in the natural reading order."
              code="See src/components/demos/SortableTable.jsx. Sorting is derived state via useMemo rather than stored, so the data and its order can never disagree."
            >
              <SortableTable />
            </ComponentSpec>

            <ComponentSpec
              name="Focus and motion"
              summary="Two rules that apply to everything on the site."
              decision="Focus is never removed, only restyled. Motion is fast when it communicates, slow when it transitions, and absent when the visitor has asked for it to be."
              usage="Every animation on this site reads its duration and easing from the motion tokens, so the whole system can be retuned in one place rather than component by component."
              a11y="prefers-reduced-motion disables scroll animation entirely and content renders in its final state. Crucially, the hidden state is applied by JavaScript rather than CSS: if scripts fail, nothing is trapped at opacity zero."
              code="EASE and DUR in src/utils/motion.js, mirrored by --duration-* and --ease-* in tokens.css."
            >
              <div className="stage-row">
                <a className="btn" href="#focus-demo" id="focus-demo">
                  Tab to me
                </a>
                <span className="t-caption">
                  Focus ring: 2px accent, 3px offset, visible on keyboard only.
                </span>
              </div>
            </ComponentSpec>
          </div>
        </div>
      </section>
    </Layout>
  );
}

/* The motif's full state vocabulary, shown together. Moved here from the
   retired playground: it documents the system rather than experimenting. */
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
