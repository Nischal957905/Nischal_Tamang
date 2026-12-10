'use client';

import { ReactNode, useEffect, useState } from 'react';
import Link from 'next/link';
import { BsGithub } from 'react-icons/bs';
import { FaLinkedin } from 'react-icons/fa';
import { FiMoon, FiSun } from 'react-icons/fi';

const menuItems = [
  { label: 'About', sectionId: 'about', hint: 'Who I am' },
  { label: 'Experience', sectionId: 'experience', hint: 'Where I have worked' },
  { label: 'Work', sectionId: 'developments', hint: 'Selected builds' },
  { label: 'Design', sectionId: 'designs', hint: 'UI explorations' },
  { label: 'Contact', sectionId: 'contact', hint: 'Say hello' },
];

type SiteShellProps = {
  children: ReactNode;
};

const SiteShell = ({ children }: SiteShellProps) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : 'auto';
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isMenuOpen]);

  useEffect(() => {
    const savedTheme = window.localStorage.getItem('theme');
    const nextTheme = savedTheme === 'light' ? 'light' : 'dark';
    setTheme(nextTheme);
    document.documentElement.dataset.theme = nextTheme;
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      setScrollProgress(max > 0 ? Math.min(doc.scrollTop / max, 1) : 0);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false);
        return;
      }

      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setIsMenuOpen((current) => !current);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const toggleTheme = () => {
    setTheme((current) => {
      const nextTheme = current === 'dark' ? 'light' : 'dark';
      document.documentElement.dataset.theme = nextTheme;
      window.localStorage.setItem('theme', nextTheme);
      return nextTheme;
    });
  };

  const navigationLink = (sectionId: string) => {
    setIsMenuOpen(false);
    window.setTimeout(() => {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    }, 40);
  };

  const ringStyle = {
    background: `conic-gradient(var(--accent) ${scrollProgress * 360}deg, var(--border-soft) 0deg)`,
  };

  return (
    <div className="site-shell relative min-h-[100svh] bg-[var(--surface-2)] text-[var(--text-primary)]">
      <div className="mx-auto max-w-3xl">{children}</div>

      {/* Floating corner control */}
      <div className="pointer-events-none fixed bottom-5 right-5 z-[60] flex flex-col items-end gap-3 md:bottom-7 md:right-7">
        <div className="pointer-events-auto flex flex-col items-end gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            className="flex h-10 w-10 items-center justify-center border border-[var(--border-soft)] bg-[var(--surface-1)]/90 text-[var(--text-muted)] backdrop-blur transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          >
            {theme === 'dark' ? <FiSun className="text-[16px]" /> : <FiMoon className="text-[16px]" />}
          </button>

          <button
            type="button"
            onClick={() => setIsMenuOpen((current) => !current)}
            className="nav-orb relative flex h-14 w-14 items-center justify-center"
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMenuOpen}
            aria-controls="command-nav"
          >
            <span className="absolute inset-0 rounded-full opacity-90" style={ringStyle} aria-hidden="true" />
            <span className="absolute inset-[3px] rounded-full bg-[var(--surface-1)]" aria-hidden="true" />
            <span className="relative text-[13px] font-bold tracking-[0.08em] text-[var(--text-primary)]">
              {isMenuOpen ? 'ESC' : 'NT'}
            </span>
          </button>
        </div>
      </div>

      {/* Command-style overlay */}
      <div
        className={`fixed inset-0 z-50 transition-all duration-300 ${
          isMenuOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
        aria-hidden={!isMenuOpen}
      >
        <button
          type="button"
          className="absolute inset-0 bg-[var(--surface-2)]/85 backdrop-blur-md"
          aria-label="Close menu overlay"
          onClick={() => setIsMenuOpen(false)}
        />

        <nav
          id="command-nav"
          className={`command-nav absolute inset-0 flex items-center justify-center px-6 transition duration-300 ${
            isMenuOpen ? 'translate-y-0' : 'translate-y-3'
          }`}
          aria-label="Primary"
        >
          <div className="w-full max-w-lg">
            <div className="mb-8 flex items-end justify-between gap-4 border-b border-[var(--border-soft)] pb-4">
              <div>
                <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-[var(--text-subtle)]">
                  Navigate
                </p>
                <p className="pt-1 text-[15px] text-[var(--text-muted)]">Jump to a section</p>
              </div>
              <p className="hidden text-[12px] text-[var(--text-subtle)] sm:block">
                <kbd className="border border-[var(--border-soft)] px-1.5 py-0.5">Ctrl</kbd>
                {' + '}
                <kbd className="border border-[var(--border-soft)] px-1.5 py-0.5">K</kbd>
              </p>
            </div>

            <ul className="space-y-1">
              <li>
                <button
                  type="button"
                  onClick={() => navigationLink('home')}
                  className="command-link group flex w-full items-baseline justify-between gap-4 px-2 py-3 text-left transition hover:bg-[var(--accent)]/10"
                >
                  <span className="text-[clamp(1.6rem,5vw,2.25rem)] font-semibold tracking-tight text-[var(--text-primary)] group-hover:text-[var(--accent)]">
                    Home
                  </span>
                  <span className="text-[13px] text-[var(--text-subtle)]">Top</span>
                </button>
              </li>
              {menuItems.map((item, index) => (
                <li key={item.sectionId}>
                  <button
                    type="button"
                    onClick={() => navigationLink(item.sectionId)}
                    className="command-link group flex w-full items-baseline justify-between gap-4 px-2 py-3 text-left transition hover:bg-[var(--accent)]/10"
                  >
                    <span className="flex items-baseline gap-3">
                      <span className="text-[12px] font-medium text-[var(--text-subtle)]">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span className="text-[clamp(1.6rem,5vw,2.25rem)] font-semibold tracking-tight text-[var(--text-primary)] group-hover:text-[var(--accent)]">
                        {item.label}
                      </span>
                    </span>
                    <span className="text-[13px] text-[var(--text-subtle)]">{item.hint}</span>
                  </button>
                </li>
              ))}
            </ul>

            <div className="mt-10 flex items-center gap-4 border-t border-[var(--border-soft)] pt-5 text-[var(--text-subtle)]">
              <Link
                href="https://github.com/Nischal957905"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="transition hover:text-[var(--accent)]"
              >
                <BsGithub className="text-[20px]" />
              </Link>
              <Link
                href="https://www.linkedin.com/in/nischal-tamang-072058240/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="transition hover:text-[var(--accent)]"
              >
                <FaLinkedin className="text-[20px]" />
              </Link>
              <span className="ml-auto text-[12px] tracking-wide">Press Esc to close</span>
            </div>
          </div>
        </nav>
      </div>
    </div>
  );
};

export default SiteShell;
