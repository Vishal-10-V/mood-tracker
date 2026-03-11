/**
 * useTheme.js
 * Custom hook for managing dark/light mode theme
 * Applies 'light' class to <html> for light mode (dark is default)
 */

import { useState, useEffect } from 'react';
import { saveTheme, getSavedTheme } from '../utils/localStorage';

const useTheme = () => {
  const [theme, setTheme] = useState(() => getSavedTheme());

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'light') {
      root.classList.add('light');
      root.classList.remove('dark');
    } else {
      root.classList.remove('light');
      root.classList.add('dark');
    }
    saveTheme(theme);
  }, [theme]);

  const toggleTheme = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));

  return { theme, isDark: theme === 'dark', toggleTheme };
};

export default useTheme;
