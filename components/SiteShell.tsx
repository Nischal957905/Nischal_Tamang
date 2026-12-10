'use client';

import { ReactNode, useEffect, useState } from 'react';
import Link from 'next/link';
import { BsGithub } from 'react-icons/bs';
import { FaLinkedin } from 'react-icons/fa';
import { FiMoon, FiSun } from 'react-icons/fi';
import { RiMenu2Fill } from 'react-icons/ri';
import { AiOutlineCloseCircle } from 'react-icons/ai';

const menuItems = [
  { label: 'About', sectionId: 'about' },
  { label: 'Experience', sectionId: 'experience' },
  { label: 'Work', sectionId: 'developments' },
  { label: 'Design', sectionId: 'designs' },
  { label: 'Contact', sectionId: 'contact' },
];

type SiteShellProps = {
  children: ReactNode;
};

const SiteShell = ({ children }: SiteShellProps) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [activeSection, setActiveSection] = useState('home');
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
    const sectionIds = ['home', ...menuItems.map((item) => item.sectionId)];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-18% 0px -60% 0px',
        threshold: [0.12, 0.3, 0.55],
      },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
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
    setActiveSection(sectionId);
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="site-shell min-h-[100svh] bg-[var(--surface-2)] text-[var(--text-primary)]">
      <header className="sticky top-0 z-50 border-b border-[var(--border-soft)] bg-[var(--surface-2)]/90 backdrop-blur">
        <div
          className="scroll-progress absolute inset-x-0 top-0 h-[2px] origin-left bg-[var(--accent)] transition-transform duration-75 ease-out"
          style={{ transform: `scaleX(${scrollProgress})` }}
          aria-hidden="true"
        />

        <div className="mx-auto flex max-w-3xl items-center gap-4 px-5 py-3.5 md:px-6">
          <button
            type="button"
            onClick={() => navigationLink('home')}
            className="shrink-0 text-[15px] font-semibold tracking-tight transition hover:text-[var(--accent)]"
          >
            Nischal Tamang
          </button>

          <nav className="ml-auto hidden items-center gap-5 md:flex" aria-label="Primary">
            {menuItems.map((item) => {
              const isActive = activeSection === item.sectionId;
              return (
                <button
                  key={item.sectionId}
                  type="button"
                  onClick={() => navigationLink(item.sectionId)}
                  className={`relative pb-0.5 text-[13px] font-medium transition ${
                    isActive
                      ? 'text-[var(--text-primary)]'
                      : 'text-[var(--text-subtle)] hover:text-[var(--text-secondary)]'
                  }`}
                  aria-current={isActive ? 'true' : undefined}
                >
                  {item.label}
                  <span
                    className={`absolute inset-x-0 -bottom-0.5 h-px bg-[var(--accent)] transition-opacity ${
                      isActive ? 'opacity-100' : 'opacity-0'
                    }`}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-3 text-[var(--text-subtle)] md:ml-1">
            <Link
              href="https://github.com/Nischal957905"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="hidden transition hover:text-[var(--accent)] sm:inline-flex"
            >
              <BsGithub className="text-[17px]" />
            </Link>
            <Link
              href="https://www.linkedin.com/in/nischal-tamang-072058240/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="hidden transition hover:text-[var(--accent)] sm:inline-flex"
            >
              <FaLinkedin className="text-[17px]" />
            </Link>
            <button
              type="button"
              className="transition hover:text-[var(--accent)]"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            >
              {theme === 'dark' ? <FiSun className="text-[16px]" /> : <FiMoon className="text-[16px]" />}
            </button>
            <button
              type="button"
              className="relative flex h-8 w-8 items-center justify-center md:hidden"
              onClick={() => setIsMenuOpen((current) => !current)}
              aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={isMenuOpen}
            >
              <RiMenu2Fill
                className={`absolute text-[19px] transition duration-300 ${
                  isMenuOpen ? 'scale-75 rotate-90 opacity-0' : 'scale-100 rotate-0 opacity-100'
                }`}
              />
              <AiOutlineCloseCircle
                className={`absolute text-[20px] text-[var(--accent)] transition duration-300 ${
                  isMenuOpen ? 'scale-100 rotate-0 opacity-100' : 'scale-75 -rotate-90 opacity-0'
                }`}
              />
            </button>
          </div>
        </div>

        <nav
          className={`overflow-hidden border-t border-[var(--border-soft)] transition-all duration-300 ease-out md:hidden ${
            isMenuOpen ? 'max-h-72 opacity-100' : 'pointer-events-none max-h-0 opacity-0'
          }`}
          aria-label="Mobile"
        >
          <ul className="mx-auto max-w-3xl px-5 py-2">
            {menuItems.map((item) => {
              const isActive = activeSection === item.sectionId;
              return (
                <li key={item.sectionId}>
                  <button
                    type="button"
                    onClick={() => navigationLink(item.sectionId)}
                    className={`flex w-full items-center justify-between py-3 text-[14px] font-medium transition ${
                      isActive ? 'text-[var(--accent)]' : 'text-[var(--text-secondary)]'
                    }`}
                    aria-current={isActive ? 'true' : undefined}
                  >
                    {item.label}
                    <span className="text-[11px] uppercase tracking-[0.14em] text-[var(--text-subtle)]">
                      {item.sectionId.slice(0, 3)}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>
      </header>

      <div className="mx-auto max-w-3xl">{children}</div>
    </div>
  );
};

export default SiteShell;
