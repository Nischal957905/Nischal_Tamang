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
    document.documentElement.style.colorScheme = nextTheme;
  }, []);

  const toggleTheme = () => {
    setTheme((current) => {
      const nextTheme = current === 'dark' ? 'light' : 'dark';
      document.documentElement.dataset.theme = nextTheme;
      document.documentElement.style.colorScheme = nextTheme;
      window.localStorage.setItem('theme', nextTheme);
      return nextTheme;
    });
  };

  return (
    <div className="site-shell relative bg-[var(--surface-2)] text-[var(--text-primary)]">
      <button
        type="button"
        onClick={toggleTheme}
        className="theme-chip touch-target absolute right-[max(1.25rem,env(safe-area-inset-right))] top-[max(1.25rem,env(safe-area-inset-top))] z-20 flex items-center justify-center text-[var(--text-subtle)] transition hover:text-[var(--accent)] md:right-6 md:top-6"
        aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
      >
        {theme === 'dark' ? <FiSun className="text-[18px]" /> : <FiMoon className="text-[18px]" />}
      </button>

      <div className="mx-auto w-full max-w-3xl min-w-0 px-0">{children}</div>
    </div>
  );
};

export default SiteShell;
