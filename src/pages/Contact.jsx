import { useState } from 'react';
import Layout from '@/components/Layout';
import Lattice from '@/components/Lattice';
import { SITE } from '@/data/site';
import { useSplitReveal, useReveal } from '@/hooks/useReveal';

const HELP = [
  {
    n: '01',
    title: 'Enterprise product design',
    body: 'End-to-end UX for complex B2B and SaaS platforms, from discovery through to handoff.',
  },
  {
    n: '02',
    title: 'Design systems',
    body: 'Token-based, multi-brand component libraries, and the documentation that makes engineers use them.',
  },
  {
    n: '03',
    title: 'AI product surfaces',
    body: 'Retrieval workflows, agents and conversational interfaces, with the confidence and error states that earn trust.',
  },
  {
    n: '04',
    title: 'UX audits and research',
    body: 'Heuristic evaluation, usability testing and stakeholder workshops that produce a decision, not a deck.',
  },
];

function CopyEmail() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(SITE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard blocked; the mailto link beside this still works */
    }
  };

  return (
    <button type="button" className="btn" onClick={copy}>
      {copied ? 'Copied' : 'Copy address'}
      <span aria-live="polite" className="sr-only">
        {copied ? 'Email address copied to clipboard' : ''}
      </span>
    </button>
  );
}

export default function Contact() {
  const headingRef = useSplitReveal();
  const bodyRef = useReveal('stagger');
  const helpRef = useReveal('stagger');

  return (
    <Layout current="contact" footer={false}>
      <section className="page-head contact-head">
        <div className="page-head-lattice" aria-hidden="true">
          <Lattice state="line" cols={22} rows={10} className="lattice" seed={44} />
        </div>
        <div className="wrap">
          <p className="t-meta">Contact · usually replies within a day</p>
          <h1 className="t-display page-head-title" data-split ref={headingRef}>
            Have a complex product
            <br />
            worth <em className="t-serif page-head-em">simplifying?</em>
          </h1>

          <div className="contact-actions" ref={bodyRef}>
            <a className="contact-mail" href={`mailto:${SITE.email}`} data-cursor="Write">
              {SITE.email}
            </a>
            <div className="contact-buttons">
              <CopyEmail />
              {SITE.socials.map((s) => (
                <a
                  key={s.href}
                  className="btn"
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="contact-body">
        <div className="wrap contact-grid">
          <div>
            <p className="t-meta">No form here</p>
            <h2 className="t-h2 contact-sub">Just write like a human.</h2>
            <p className="contact-note">
              An email from your own inbox beats any form. Tell me about the
              product, the constraint and the timeline. If you want the short
              version first, one paragraph is plenty.
            </p>
          </div>

          <dl className="contact-facts">
            <div>
              <dt className="t-meta">Based</dt>
              <dd>{SITE.location}</dd>
            </div>
            <div>
              <dt className="t-meta">Working with</dt>
              <dd>Teams globally, remote</dd>
            </div>
            <div>
              <dt className="t-meta">Status</dt>
              <dd>{SITE.availability}</dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="contact-help">
        <div className="wrap">
          <p className="t-meta">Where I&rsquo;m most useful</p>
          <div className="help-grid" ref={helpRef}>
            {HELP.map((h) => (
              <article key={h.n} className="help-card">
                <span className="t-meta">{h.n}</span>
                <h3>{h.title}</h3>
                <p>{h.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
