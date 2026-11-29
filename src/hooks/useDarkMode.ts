import { useCallback, useEffect, useState } from 'react';

export type ColorScheme = 'light' | 'dark';

const STORAGE_KEY = 'themehub-theme';

/**
 * Light/dark theme, persisted in localStorage (default: light).
 * Tailwind is configured with darkMode: 'class' (see tailwind.config.js),
 * so toggling the `dark` class on <html> switches all `dark:` variants.
 * index.html also applies the stored class before React mounts to avoid a flash.
 */
export function useDarkMode() {
  const [theme, setTheme] = useState<ColorScheme>(() => {
    try {
      return localStorage.getItem(STORAGE_KEY) === 'dark' ? 'dark' : 'light';
    } catch {
      return 'light';
    }
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      // Storage unavailable — theme applies for this session only.
    }
  }, [theme]);

  const toggle = useCallback(() => {
    setTheme((t) => (t === 'dark' ? 'light' : 'dark'));
  }, []);

  return { theme, isDark: theme === 'dark', toggle };
}
