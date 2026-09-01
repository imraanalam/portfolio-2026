import { useEffect } from 'react';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import Cursor from '@/components/Cursor';
import PageVeil from '@/components/PageVeil';
import { useLenis } from '@/hooks/useLenis';
import { refreshScroll } from '@/utils/motion';
import { DensityProvider } from '@/hooks/useDensity';

/**
 * Shared shell for every page. Owns the things that must exist exactly once:
 * smooth scrolling, the cursor, the transition veil and the site chrome.
 */
export default function Layout({ current, children, footer = 'full' }) {
  useLenis();

  // Images settling changes document height, which invalidates every
  // ScrollTrigger start/end computed before they loaded.
  useEffect(() => {
    const onLoad = () => refreshScroll();
    window.addEventListener('load', onLoad);
    document.fonts?.ready.then(refreshScroll);
    return () => window.removeEventListener('load', onLoad);
  }, []);

  return (
    <DensityProvider>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <PageVeil />
      <Cursor />
      <Nav current={current} />
      <main id="main">{children}</main>
      {footer !== false && <Footer minimal={footer === 'minimal'} />}
    </DensityProvider>
  );
}
