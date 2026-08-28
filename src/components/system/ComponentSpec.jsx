import { useId, useState } from 'react';

const TABS = ['Decision', 'Usage', 'Accessibility', 'Implementation'];

/**
 * A documented component: the live thing on top, and the four questions that
 * actually get asked about it underneath.
 *
 * The tab order is deliberate. "Decision" comes first because the most common
 * failure with a component library is not building the component wrong, it is
 * reaching for the right component in the wrong place.
 */
export default function ComponentSpec({ name, summary, children, decision, usage, a11y, code }) {
  const [tab, setTab] = useState('Decision');
  const [open, setOpen] = useState(false);
  const id = useId();

  const content = { Decision: decision, Usage: usage, Accessibility: a11y, Implementation: code };

  return (
    <article className="spec">
      <header className="spec-head">
        <div>
          <h3 className="spec-name">{name}</h3>
          <p className="spec-summary">{summary}</p>
        </div>
        <button
          type="button"
          className="btn"
          aria-expanded={open}
          aria-controls={`${id}-panel`}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? 'Hide notes' : 'Notes'}
        </button>
      </header>

      <div className="spec-stage">{children}</div>

      <div id={`${id}-panel`} className="spec-panel" hidden={!open}>
        <div className="spec-tabs" role="tablist" aria-label={`${name} documentation`}>
          {TABS.map((t) => (
            <button
              key={t}
              type="button"
              role="tab"
              id={`${id}-tab-${t}`}
              aria-selected={tab === t}
              aria-controls={`${id}-tabpanel`}
              tabIndex={tab === t ? 0 : -1}
              className={`spec-tab${tab === t ? ' is-active' : ''}`}
              onClick={() => setTab(t)}
              onKeyDown={(e) => {
                // Roving focus, per the WAI tabs pattern.
                const i = TABS.indexOf(tab);
                if (e.key === 'ArrowRight') setTab(TABS[(i + 1) % TABS.length]);
                if (e.key === 'ArrowLeft') setTab(TABS[(i - 1 + TABS.length) % TABS.length]);
              }}
            >
              {t}
            </button>
          ))}
        </div>
        <div
          id={`${id}-tabpanel`}
          role="tabpanel"
          aria-labelledby={`${id}-tab-${tab}`}
          className="spec-tabpanel"
          tabIndex={0}
        >
          {typeof content[tab] === 'string' ? <p>{content[tab]}</p> : content[tab]}
        </div>
      </div>
    </article>
  );
}
