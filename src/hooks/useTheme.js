import { useEffect, useState } from 'react';

const STORAGE_KEY = 'theme';
const root = document.documentElement;

export function useTheme() {
  const [theme, setTheme] = useState(() => root.dataset.theme);

  const isDark = theme === 'dark';

  const onCheckedToggleTheme = () => {
    const nextTheme = isDark ? 'light' : 'dark';

    try {
      localStorage.setItem(STORAGE_KEY, nextTheme);
    } catch {
      /*  storage unavailable: the theme will change, but it won't be saved */
    }
    setTheme(nextTheme);
  };

  useEffect(() => {
    root.setAttribute('data-theme', theme);
  }, [theme]);

  return { isDark, onCheckedToggleTheme };
}
