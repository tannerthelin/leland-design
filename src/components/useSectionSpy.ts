import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useActiveSection } from './ActiveSectionContext';

/**
 * Wires a single long page made of anchored sections to the sidebar:
 *  - scrolls to the section named in the URL hash on arrival (deep links)
 *  - keeps `activeId` in sync with whatever section is in view (scroll spy)
 *
 * Pass the ordered (top-to-bottom) list of section ids rendered on the page.
 */
export function useSectionSpy(ids: string[]) {
  const { setActiveId } = useActiveSection();
  const location = useLocation();
  const key = ids.join(',');

  // Deep-link: scroll to the hash target on arrival / hash change.
  useEffect(() => {
    const hash = location.hash.replace('#', '');
    if (hash && ids.includes(hash)) {
      requestAnimationFrame(() => {
        document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
      setActiveId(hash);
    } else {
      window.scrollTo({ top: 0 });
      setActiveId(ids[0] ?? null);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname, location.hash, key]);

  // Scroll spy: the active section is the last one whose top has crossed the
  // threshold — and the final section once the page is scrolled to the bottom
  // (a short last section can never reach the top of a finite page).
  useEffect(() => {
    const els = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (els.length === 0) return;

    const THRESHOLD = 120;
    let raf = 0;

    const compute = () => {
      raf = 0;
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      if (atBottom) {
        setActiveId(els[els.length - 1].id);
        return;
      }
      let current = els[0].id;
      for (const el of els) {
        if (el.getBoundingClientRect().top <= THRESHOLD) current = el.id;
        else break;
      }
      setActiveId(current);
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(compute);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    compute();
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  // Reset when leaving the page.
  useEffect(() => {
    return () => setActiveId(null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}
