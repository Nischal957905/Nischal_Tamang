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
        rootMargin: '-20% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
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

  const NavLinks = ({ variant }: { variant: 'desktop' | 'mobile' }) => (
    <ul className={variant === 'desktop' ? 'space-y-4' : 'space-y-1 py-2'}>
      {menuItems.map((item, index) => {
        const isActive = activeSection === item.sectionId;
        return (
          <li key={item.sectionId}>
            <button
              type="button"
              onClick={() => navigationLink(item.sectionId)}
              className={`group flex w-full items-center gap-3 text-left transition ${
                variant === 'desktop'
                  ? 'py-0.5'
                  : 'justify-end px-3 py-3'
              }`}
              aria-current={isActive ? 'true' : undefined}
            >
              {variant === 'desktop' && (
                <span
                  className={`nav-indicator h-px transition-all duration-300 ${
                    isActive
                      ? 'w-12 bg-[var(--text-primary)]'
                      : 'w-6 bg-[var(--border-medium)] group-hover:w-10 group-hover:bg-[var(--text-muted)]'
                  }`}
                  aria-hidden="true"
                />
              )}
              <span
                className={`text-[12px] font-semibold uppercase tracking-[0.14em] transition ${
                  isActive
                    ? 'text-[var(--text-primary)]'
                    : 'text-[var(--text-subtle)] group-hover:text-[var(--text-secondary)]'
                }`}
              >
                {variant === 'mobile' ? `${String(index + 1).padStart(2, '0')}. ${item.label}` : item.label}
              </span>
            </button>
          </li>
        );
      })}
    </ul>
  );

  const Socials = ({ className = '' }: { className?: string }) => (
    <div className={`flex items-center gap-4 text-[var(--text-subtle)] ${className}`}>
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
      <button
        type="button"
        className="text-[16px] transition hover:text-[var(--accent)]"
        onClick={toggleTheme}
        aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
      >
        {theme === 'dark' ? <FiSun /> : <FiMoon />}
      </button>
    </div>
  );

  return (
    <div className="site-shell min-h-[100svh] bg-[var(--surface-2)] text-[var(--text-primary)]">
      {/* Mobile top bar */}
      <header className="sticky top-0 z-50 flex items-center border-b border-[var(--border-soft)] bg-[var(--surface-2)]/90 px-5 py-4 backdrop-blur lg:hidden">
        <button
          type="button"
          className="text-[15px] font-semibold tracking-tight"
          onClick={() => navigationLink('home')}
        >
          Nischal Tamang
        </button>
        <button
          type="button"
          className="ml-auto mr-2 flex h-8 w-8 items-center justify-center text-[var(--text-muted)] transition hover:text-[var(--accent)]"
          onClick={toggleTheme}
          aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
        >
          {theme === 'dark' ? <FiSun /> : <FiMoon />}
        </button>
        <button
          type="button"
          className="relative flex h-8 w-8 items-center justify-center text-[var(--text-secondary)] transition hover:text-[var(--accent)]"
          onClick={() => setIsMenuOpen((current) => !current)}
          aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isMenuOpen}
        >
          <RiMenu2Fill
            className={`absolute text-[20px] transition duration-300 ${
              isMenuOpen ? 'scale-75 rotate-90 opacity-0' : 'scale-100 rotate-0 opacity-100'
            }`}
          />
          <AiOutlineCloseCircle
            className={`absolute text-[21px] text-[var(--accent)] transition duration-300 ${
              isMenuOpen ? 'scale-100 rotate-0 opacity-100' : 'scale-75 -rotate-90 opacity-0'
            }`}
          />
        </button>
      </header>

      <nav
        className={`fixed inset-x-4 top-[68px] z-40 overflow-hidden border border-[var(--border-soft)] bg-[var(--overlay)] px-2 backdrop-blur transition-all duration-300 ease-out lg:hidden ${
          isMenuOpen
            ? 'max-h-[360px] translate-y-0 opacity-100'
            : 'pointer-events-none max-h-0 -translate-y-2 opacity-0'
        }`}
      >
        <NavLinks variant="mobile" />
      </nav>

      <div className="mx-auto grid w-full max-w-6xl lg:grid-cols-[minmax(260px,340px)_minmax(0,1fr)] lg:gap-10 lg:px-6 xl:gap-16">
        {/* Desktop sticky identity + nav */}
        <aside className="relative hidden lg:block">
          <div className="sticky top-0 flex min-h-[100svh] flex-col py-16 pr-4">
            <div>
              <button
                type="button"
                onClick={() => navigationLink('home')}
                className="text-left text-[clamp(2rem,3vw,2.75rem)] font-bold leading-[1.05] tracking-tight text-[var(--text-primary)] transition hover:text-[var(--accent)]"
              >
                Nischal Tamang
              </button>
              <p className="pt-3 text-[16px] font-medium text-[var(--text-secondary)]">
                Software Engineer &amp; UI Designer
              </p>
              <p className="max-w-[18rem] pt-3 text-[14px] leading-relaxed text-[var(--text-muted)]">
                I build responsive web apps and clean interfaces focused on usability, performance, and clarity.
              </p>
            </div>

            <nav className="pt-12" aria-label="Primary">
              <NavLinks variant="desktop" />
            </nav>

            <div className="mt-auto pt-12">
              <Socials />
            </div>
          </div>
        </aside>

        <main className="min-w-0">{children}</main>
      </div>
    </div>
  );
};

export default SiteShell;
