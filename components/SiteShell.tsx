'use client';

import { ReactNode, useEffect, useState } from 'react';
import { FiMoon, FiSun } from 'react-icons/fi';

type SiteShellProps = {
  children: ReactNode;
};

const SiteShell = ({ children }: SiteShellProps) => {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');

  useEffect(() => {
    const savedTheme = window.localStorage.getItem('theme');
    const nextTheme = savedTheme === 'light' ? 'light' : 'dark';
    setTheme(nextTheme);
    document.documentElement.dataset.theme = nextTheme;
  }, []);

  const toggleTheme = () => {
    setTheme((current) => {
      const nextTheme = current === 'dark' ? 'light' : 'dark';
      document.documentElement.dataset.theme = nextTheme;
      window.localStorage.setItem('theme', nextTheme);
      return nextTheme;
    });
  };

  return (
    <div className="site-shell relative min-h-[100svh] bg-[var(--surface-2)] text-[var(--text-primary)]">
      <button
        type="button"
        onClick={toggleTheme}
        className="theme-chip absolute right-5 top-5 z-20 flex h-9 w-9 items-center justify-center text-[var(--text-subtle)] transition hover:text-[var(--accent)] md:right-6 md:top-6"
        aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
      >
        {theme === 'dark' ? <FiSun className="text-[17px]" /> : <FiMoon className="text-[17px]" />}
      </button>

      <div className="mx-auto max-w-3xl">{children}</div>
    </div>
  );
};

export default SiteShell;
