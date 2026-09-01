import { useState } from 'react';
import Layout from '@/components/Layout';
import { SITE } from '@/data/site';
import { useSplitReveal } from '@/hooks/useReveal';
import { AtLeast } from '@/hooks/useDensity';

const HELP = [
  {
    k: 'Enterprise product design',
    v: 'End-to-end UX for complex B2B and SaaS platforms, from discovery through to handoff.',
  },
  {
    k: 'Design systems',
    v: 'Token-based, multi-brand component libraries, and the documentation that makes engineers use them.',
  },
  {
    k: 'AI product surfaces',
    v: 'Retrieval workflows, agents and conversational interfaces, with the confidence and error states that earn trust.',
  },
  {
    k: 'UX audits and research',
    v: 'Heuristic evaluation, usability testing and stakeholder workshops that produce a decision, not a deck.',
  },
];

function CopyEmail() {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      className="btn"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(SITE.email);
          setCopied(true);
          setTimeout(() => setCopied(false), 1800);
        } catch {
          /* clipboard blocked; the address beside this is selectable */
        }
      }}
    >
      {copied ? 'Copied' : 'Copy address'}
      <span aria-live="polite" className="sr-only">
        {copied ? 'Email address copied to clipboard' : ''}
      </span>
    </button>
  );
}

/**
 * The colophon. A document ends by telling you who made it and how to reach
 * them, so this is set as one rather than as a landing page with a form.
 */
export default function Contact() {
  const h = useSplitReveal();

  return (
    <Layout current="contact" footer="minimal">
      <div className="wrap">
        <section className="doc-section colophon">
          <p className="doc-num">
            <b>§</b> &nbsp;Colophon &middot; usually replies within a day
          </p>

          <h1 className="doc-h colophon-h" data-split ref={h}>
            Something worth <em>simplifying?</em>
          </h1>

          <a className="colophon-mail" href={`mailto:${SITE.email}`} data-cursor="Write">
            {SITE.email}
          </a>

          <div className="colophon-actions">
            <CopyEmail />
            {SITE.socials.map((s) => (
              <a key={s.href} className="btn" href={s.href} target="_blank" rel="noopener noreferrer">
                {s.label}
              </a>
            ))}
          </div>

          <table className="doc-data colophon-facts">
            <tbody>
              <tr>
                <td>Based</td>
                <td className="dim">{SITE.location}</td>
              </tr>
              <tr>
                <td>Working with</td>
                <td className="dim">Teams globally, remote</td>
              </tr>
              <tr>
                <td>Status</td>
                <td className="dim">{SITE.availability}</td>
              </tr>
              <tr>
                <td>No form</td>
                <td className="dim">
                  An email from your own inbox beats any form. One paragraph is plenty.
                </td>
              </tr>
            </tbody>
          </table>
        </section>

        <AtLeast level="standard">
          <section className="doc-section">
            <p className="doc-num">
              <b>§</b> &nbsp;Where I&rsquo;m most useful
            </p>
            <ol className="doc-list">
              {HELP.map((x, i) => (
                <li key={x.k}>
                  <span className="doc-list-n">{String(i + 1).padStart(2, '0')}</span>
                  <span className="doc-list-k">{x.k}</span>
                  <p className="doc-list-v">{x.v}</p>
                </li>
              ))}
            </ol>
          </section>
        </AtLeast>
      </div>
    </Layout>
  );
}
