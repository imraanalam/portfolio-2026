import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

/**
 * The density lever.
 *
 * The site's argument is that complex products should give you only what you
 * need. Applying that to the portfolio itself means the visitor sets how much
 * site they get, rather than the author deciding for everyone.
 *
 *   terse     the argument only. Roughly ninety seconds.
 *   standard  the argument plus its evidence. The default.
 *   full      every artefact, caveat and figure.
 *
 * A hiring manager triaging forty portfolios and a designer reading one
 * properly want different documents. This is the same document twice.
 */

export const LEVELS = ['terse', 'standard', 'full'];
const RANK = { terse: 0, standard: 1, full: 2 };
const STORAGE_KEY = 'ia-density';

const DensityContext = createContext({
  density: 'standard',
  rank: 1,
  setDensity: () => {},
  atLeast: () => true,
});

function read() {
  try {
    const v = localStorage.getItem(STORAGE_KEY);
    return LEVELS.includes(v) ? v : 'standard';
  } catch {
    return 'standard';
  }
}

export function DensityProvider({ children }) {
  const [density, setDensityState] = useState(read);

  useEffect(() => {
    // CSS needs it too: some reductions are presentational rather than
    // structural, and are cheaper as a selector than as a re-render.
    document.documentElement.setAttribute('data-density', density);
    try {
      localStorage.setItem(STORAGE_KEY, density);
    } catch {
      /* storage unavailable; the attribute still applies for this session */
    }
  }, [density]);

  const setDensity = useCallback((next) => {
    if (LEVELS.includes(next)) setDensityState(next);
  }, []);

  const value = useMemo(
    () => ({
      density,
      rank: RANK[density],
      setDensity,
      atLeast: (level) => RANK[density] >= RANK[level],
    }),
    [density, setDensity],
  );

  return <DensityContext.Provider value={value}>{children}</DensityContext.Provider>;
}

export const useDensity = () => useContext(DensityContext);

/**
 * Renders children only at or above a given level.
 *
 * Content is removed from the DOM rather than hidden, because the promise is
 * a shorter document, not a shorter-looking one. Anything a screen reader or
 * a search engine must always see does not belong in here.
 */
export function AtLeast({ level = 'standard', children }) {
  const { atLeast } = useDensity();
  return atLeast(level) ? children : null;
}

/** Renders children only at exactly one level. */
export function AtDensity({ level, children }) {
  const { density } = useDensity();
  return density === level ? children : null;
}
