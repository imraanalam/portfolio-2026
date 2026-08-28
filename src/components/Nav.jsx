import { useEffect, useRef, useState } from 'react';
import { NAV, SITE } from '@/data/site';
import { useTheme } from '@/hooks/useTheme';

/**
 * Hides on scroll down, returns on scroll up. The 6px threshold means it
 * never flickers on small corrections, and it always returns before the
 * visitor has to go looking for it.
 */
function useHideOnScroll() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    let last = 0;

    const update = (y) => {
      el.classList.toggle('is-stuck', y > 24);
      if (y > 200 && y > last + 6) el.classList.add('is-hidden');
      else if (y < last - 6 || y < 200) el.classList.remove('is-hidden');
      last = y;
    };

    const lenis = window.lenis;
    if (lenis) {
      const onScroll = ({ scroll }) => update(scroll);
      lenis.on('scroll', onScroll);
      return () => lenis.off('scroll', onScroll);
    }

    const onScroll = () => update(window.scrollY);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return ref;
}

function ThemeToggle() {
  const { resolved, toggle } = useTheme();
  return (
    <button
      type="button"
      className="btn btn-icon"
      onClick={toggle}
      aria-label={`Switch to ${resolved === 'dark' ? 'light' : 'dark'} theme`}
    >
      <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" fill="none">
        {resolved === 'dark' ? (
          <path
            d="M13.5 9.6A5.8 5.8 0 0 1 6.4 2.5 5.8 5.8 0 1 0 13.5 9.6Z"
            stroke="currentColor"
            strokeWidth="1.3"
            strokeLinejoin="round"
          />
        ) : (
          <>
            <circle cx="8" cy="8" r="3.1" stroke="currentColor" strokeWidth="1.3" />
            <path
              d="M8 1v1.6M8 13.4V15M15 8h-1.6M2.6 8H1M12.9 3.1l-1.1 1.1M4.2 11.8l-1.1 1.1M12.9 12.9l-1.1-1.1M4.2 4.2 3.1 3.1"
              stroke="currentColor"
              strokeWidth="1.3"
              strokeLinecap="round"
            />
          </>
        )}
      </svg>
    </button>
  );
}

export default function Nav({ current }) {
  const ref = useHideOnScroll();
  const [open, setOpen] = useState(false);
  const panelRef = useRef(null);
  const toggleRef = useRef(null);

  /* While the panel is open: Escape closes it, the page behind cannot
     scroll, focus moves into the panel and returns to the button on close. */
  useEffect(() => {
    if (!open) return undefined;

    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };

    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    window.lenis?.stop();
    panelRef.current?.querySelector('a')?.focus();

    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
      window.lenis?.start();
    };
  }, [open]);

  const isCurrent = (label) => current === label.toLowerCase();

  return (
    <>
      <header className="nav" ref={ref}>
        <a className="nav-mark" href="/" aria-label={`${SITE.name}, home`}>
          {SITE.name}
        </a>

        <nav className="nav-links" aria-label="Primary">
          {NAV.map((item) => (
            <a
              key={item.href}
              className="nav-link"
              href={item.href}
              aria-current={isCurrent(item.label) ? 'page' : undefined}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <ThemeToggle />
          <a className="btn btn-primary nav-cta" href={`mailto:${SITE.email}`}>
            Let&rsquo;s talk <span aria-hidden="true">&rarr;</span>
          </a>
          <button
            ref={toggleRef}
            type="button"
            className="btn btn-icon nav-burger"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
          >
            <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
              {open ? (
                <path
                  d="M3 3l10 10M13 3L3 13"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                />
              ) : (
                <path
                  d="M2 5h12M2 11h12"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                />
              )}
            </svg>
          </button>
        </div>
      </header>

      <div
        id="mobile-nav"
        className={`mobile-nav${open ? ' is-open' : ''}`}
        ref={panelRef}
        hidden={!open}
      >
        <nav aria-label="Primary, mobile">
          {NAV.map((item, i) => (
            <a
              key={item.href}
              href={item.href}
              aria-current={isCurrent(item.label) ? 'page' : undefined}
              style={{ '--i': i }}
            >
              <span className="t-meta">{String(i + 1).padStart(2, '0')}</span>
              {item.label}
            </a>
          ))}
        </nav>
        <a className="mobile-nav-cta" href={`mailto:${SITE.email}`}>
          {SITE.email}
        </a>
      </div>
    </>
  );
}
