import { useEffect, useState } from 'react';
import { SITE } from '@/data/site';
import Lattice from '@/components/Lattice';
import { useSplitReveal } from '@/hooks/useReveal';

function LocalTime() {
  const [time, setTime] = useState('');

  useEffect(() => {
    const fmt = new Intl.DateTimeFormat('en-GB', {
      timeZone: SITE.timezone,
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    });
    const tick = () => setTime(`${fmt.format(new Date())} IST`);
    tick();
    const id = setInterval(tick, 30_000);
    return () => clearInterval(id);
  }, []);

  return <span>{time}</span>;
}

/**
 * The close, not a footer. The lattice resolves to a single line here, which
 * is the last beat of the motif: the system has been simplified.
 */
/**
 * `minimal` drops the closing CTA and keeps only the meta bar. The contact
 * page is already the call to action, so repeating it there would be noise,
 * but it still needs the footer landmark, the copyright and the socials.
 */
export default function Footer({ minimal = false }) {
  const headingRef = useSplitReveal();

  return (
    <footer className={`site-footer${minimal ? ' is-minimal' : ''}`}>
      {!minimal && (
        <div className="site-footer-lattice" aria-hidden="true">
          <Lattice state="line" cols={24} rows={4} className="lattice" seed={12} />
        </div>
      )}

      <div className="wrap site-footer-inner">
        {!minimal && (
          <>
            <p className="t-meta">Currently {SITE.availability.toLowerCase()}</p>

            <h2 className="t-display site-footer-heading" data-split ref={headingRef}>
              Something worth
              <br />
              simplifying?
            </h2>

            <a className="site-footer-mail" href={`mailto:${SITE.email}`} data-cursor="Write">
              {SITE.email}
              <span aria-hidden="true">&rarr;</span>
            </a>
          </>
        )}

        <div className="site-footer-meta">
          <span>&copy; {new Date().getFullYear()} {SITE.name}</span>
          <nav aria-label="Elsewhere">
            {SITE.socials.map((s) => (
              <a key={s.href} href={s.href} target="_blank" rel="noopener noreferrer">
                {s.label}
              </a>
            ))}
          </nav>
          <span>
            {SITE.location} · <LocalTime />
          </span>
        </div>
      </div>
    </footer>
  );
}
