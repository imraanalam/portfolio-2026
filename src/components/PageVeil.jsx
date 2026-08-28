import { useEffect, useRef } from 'react';
import { gsap, EASE, DUR, prefersReducedMotion } from '@/utils/motion';

/**
 * Circle-wipe page transition.
 *
 * This is what lets a multi-page build feel continuous: real URL navigation,
 * but the blank flash between documents is covered by a wipe that starts at
 * the click point. Kept from the previous build, where it was already tuned.
 *
 * Modified clicks, external links and reduced-motion all fall through to
 * normal navigation.
 */
export default function PageVeil() {
  const ref = useRef(null);

  useEffect(() => {
    const veil = ref.current;
    if (!veil) return undefined;

    // Opening: uncover the page.
    if (prefersReducedMotion()) {
      gsap.set(veil, { clipPath: 'circle(0% at 50% 50%)' });
    } else {
      gsap.fromTo(
        veil,
        { clipPath: 'circle(150% at 50% 50%)' },
        { clipPath: 'circle(0% at 50% 50%)', duration: DUR.page, ease: EASE.inOut },
      );
    }

    const onClick = (e) => {
      if (e.defaultPrevented || e.button !== 0) return;
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;

      const link = e.target.closest('a[href]');
      if (!link || link.target === '_blank' || link.hasAttribute('download')) return;

      const href = link.getAttribute('href');
      if (!href || href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('tel:')) {
        return;
      }

      const url = new URL(link.href, window.location.href);
      if (url.origin !== window.location.origin) return;
      if (url.pathname === window.location.pathname) return;
      if (prefersReducedMotion()) return;

      e.preventDefault();
      window.lenis?.stop();

      const x = e.clientX || window.innerWidth / 2;
      const y = e.clientY || window.innerHeight / 2;

      gsap.fromTo(
        veil,
        { clipPath: `circle(0% at ${x}px ${y}px)` },
        {
          clipPath: `circle(150% at ${x}px ${y}px)`,
          duration: 0.6,
          ease: 'power3.in',
          onComplete: () => {
            window.location.href = link.href;
          },
        },
      );
    };

    document.addEventListener('click', onClick);

    // Back/forward from the bfcache restores a covered veil. Clear it.
    const onPageShow = (e) => {
      if (!e.persisted) return;
      gsap.set(veil, { clipPath: 'circle(0% at 50% 50%)' });
      window.lenis?.start();
    };
    window.addEventListener('pageshow', onPageShow);

    return () => {
      document.removeEventListener('click', onClick);
      window.removeEventListener('pageshow', onPageShow);
    };
  }, []);

  return <div className="veil" ref={ref} aria-hidden="true" />;
}
