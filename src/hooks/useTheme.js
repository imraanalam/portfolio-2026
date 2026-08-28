import { useCallback, useEffect, useState } from 'react';

const STORAGE_KEY = 'ia-theme';

/**
 * Three states, matching the token layer in tokens.css:
 *   'system'  no data-theme attribute, prefers-color-scheme decides
 *   'light'   data-theme="light"
 *   'dark'    data-theme="dark"
 *
 * The initial paint is handled by an inline script in each HTML entry, so
 * this hook only takes over once React mounts. Reading storage is wrapped
 * because it throws outright in some privacy modes.
 */
function read() {
  try {
    const v = localStorage.getItem(STORAGE_KEY);
    return v === 'light' || v === 'dark' ? v : 'system';
  } catch {
    return 'system';
  }
}

function apply(theme) {
  const root = document.documentElement;
  if (theme === 'system') root.removeAttribute('data-theme');
  else root.setAttribute('data-theme', theme);
}

export function useTheme() {
  const [theme, setTheme] = useState(read);

  useEffect(() => {
    apply(theme);
    try {
      if (theme === 'system') localStorage.removeItem(STORAGE_KEY);
      else localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      /* storage unavailable; the attribute is still applied for this session */
    }
  }, [theme]);

  // Follow the OS while the visitor hasn't made an explicit choice.
  useEffect(() => {
    if (theme !== 'system') return undefined;
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = () => apply('system');
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, [theme]);

  const resolved =
    theme === 'system'
      ? window.matchMedia('(prefers-color-scheme: dark)').matches
        ? 'dark'
        : 'light'
      : theme;

  const toggle = useCallback(() => {
    setTheme((t) => {
      const current =
        t === 'system'
          ? window.matchMedia('(prefers-color-scheme: dark)').matches
            ? 'dark'
            : 'light'
          : t;
      return current === 'dark' ? 'light' : 'dark';
    });
  }, []);

  return { theme, resolved, setTheme, toggle };
}
