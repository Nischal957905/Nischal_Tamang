'use client'
import { useEffect, useState } from "react";
import Image from 'next/image';
import Link from 'next/link';
import { RiMenu2Fill } from "react-icons/ri";
import { BsGithub } from "react-icons/bs";
import { AiOutlineCloseCircle } from 'react-icons/ai';
import { FaLinkedin } from "react-icons/fa";
import { FiMoon, FiSun } from "react-icons/fi";

const HomePage = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');

  const toggleMenu = () => {
    setIsMenuOpen((current) => !current);
  };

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
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  const menuItems = [
    { label: 'About', sectionId: 'about' },
    { label: 'Experience', sectionId: 'experience' },
    { label: 'Work', sectionId: 'developments' },
    { label: 'Design', sectionId: 'designs' },
    { label: 'Contact', sectionId: 'contact' },
  ];

  return (
    <div id="home" className="relative min-h-[100svh] overflow-hidden bg-[var(--surface-1)] text-[var(--text-primary)]">
      <div className="hero-atmosphere pointer-events-none absolute inset-0" aria-hidden="true" />

      {/* Mobile Navigation */}
      <div className="menu-section sticky top-0 z-50 flex items-center border-b border-[var(--border-soft)] bg-[var(--surface-1)]/90 px-5 py-4 backdrop-blur md:hidden">
        <div className="text-[15px] font-semibold tracking-tight">
          <Link href="/">Nischal Tamang</Link>
        </div>
        <button
          type="button"
          className="ml-auto mr-2 flex h-8 w-8 items-center justify-center text-[16px] text-[var(--text-muted)] transition hover:text-[var(--accent)]"
          onClick={toggleTheme}
          aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
        >
          {theme === 'dark' ? <FiSun /> : <FiMoon />}
        </button>
        <button
          type="button"
          className="relative flex h-8 w-8 items-center justify-center text-[var(--text-secondary)] transition hover:text-[var(--accent)]"
          onClick={toggleMenu}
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
      </div>

      <nav
        className={`fixed inset-x-4 top-[68px] z-40 overflow-hidden border border-[var(--border-soft)] bg-[var(--overlay)] px-2 backdrop-blur transition-all duration-300 ease-out md:hidden ${
          isMenuOpen
            ? 'max-h-[360px] translate-y-0 opacity-100'
            : 'pointer-events-none max-h-0 -translate-y-2 opacity-0'
        }`}
      >
        <ul className="space-y-0.5 py-2 text-[14px]">
          {menuItems.map((item) => (
            <li key={item.sectionId}>
              <button
                type="button"
                className="flex w-full items-center justify-end px-3 py-3 font-medium text-[var(--text-secondary)] transition hover:text-[var(--accent)]"
                onClick={() => navigationLink(item.sectionId)}
              >
                {item.label}
              </button>
            </li>
          ))}
        </ul>
      </nav>

      {/* Desktop Navigation */}
      <div className="menu-section sticky top-0 z-50 hidden border-b border-[var(--border-soft)] bg-[var(--surface-1)]/90 px-6 py-4 backdrop-blur md:flex md:items-center">
        <div className="text-[15px] font-semibold tracking-tight text-[var(--text-subtle)]">
          <Link href="/" className="transition hover:text-[var(--text-primary)]">
            NT
          </Link>
        </div>
        <nav className="ml-auto flex items-center gap-5 text-[13px] font-medium text-[var(--text-muted)] lg:gap-7">
          {menuItems.map((item) => (
            <button
              key={item.sectionId}
              type="button"
              onClick={() => navigationLink(item.sectionId)}
              className="transition hover:text-[var(--text-primary)]"
            >
              {item.label}
            </button>
          ))}
          <button
            type="button"
            className="flex h-8 w-8 items-center justify-center text-[16px] transition hover:text-[var(--accent)]"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          >
            {theme === 'dark' ? <FiSun /> : <FiMoon />}
          </button>
        </nav>
      </div>

      <div className="relative px-5 pb-16 pt-10 md:px-6 md:pb-20 md:pt-16 lg:pt-20">
        <div className="hero-section mx-auto grid w-full max-w-5xl items-center gap-10 md:min-h-[calc(100svh-88px)] md:grid-cols-[minmax(0,1.15fr)_minmax(0,0.7fr)] md:gap-12 lg:gap-16">
          <div className="hero-copy max-w-xl">
            <h1 className="text-[clamp(2.75rem,8vw,4.75rem)] font-bold tracking-tight leading-[0.95]">
              Nischal Tamang
            </h1>
            <p className="pt-4 text-[17px] font-medium text-[var(--text-secondary)] md:text-[19px]">
              Software Engineer &amp; UI Designer
            </p>
            <p className="max-w-[34rem] pt-4 text-[15px] leading-relaxed text-[var(--text-muted)] md:text-[16px]">
              I build responsive web apps and clean interfaces focused on usability, performance, and clarity.
            </p>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-3 pt-8">
              <button
                type="button"
                onClick={() => navigationLink('developments')}
                className="bg-[var(--accent)] px-5 py-2.5 text-[14px] font-semibold text-white transition hover:opacity-90"
              >
                View Work
              </button>
              <button
                type="button"
                onClick={() => navigationLink('contact')}
                className="text-[14px] font-medium text-[var(--text-muted)] transition hover:text-[var(--accent)]"
              >
                Contact
              </button>
            </div>

            <div className="flex items-center gap-4 pt-7 text-[var(--text-subtle)]">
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
            </div>
          </div>

          <div className="hero-portrait-wrap relative mx-auto hidden w-full max-w-[280px] md:mx-0 md:block md:max-w-none">
            <div className="relative aspect-[4/5] w-full overflow-hidden">
              <Image
                src="/assets/images/nischal2.png"
                alt="Portrait of Nischal Tamang"
                fill
                priority
                sizes="(min-width: 768px) 320px, 0px"
                className="hero-portrait object-contain object-bottom opacity-90"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
