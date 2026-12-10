'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { BsGithub } from 'react-icons/bs';
import { FaLinkedin } from 'react-icons/fa';

const jumps = [
  { label: 'About', sectionId: 'about' },
  { label: 'Experience', sectionId: 'experience' },
  { label: 'Work', sectionId: 'developments' },
  { label: 'Design', sectionId: 'designs' },
  { label: 'Contact', sectionId: 'contact' },
];

const HomePage = () => {
  const [tocOpacity, setTocOpacity] = useState(1);

  useEffect(() => {
    const home = document.getElementById('home');
    if (!home) {
      return;
    }

    const onScroll = () => {
      const rect = home.getBoundingClientRect();
      const fadeStart = 40;
      const fadeEnd = Math.max(home.offsetHeight * 0.55, 220);
      const traveled = Math.max(0, -rect.top);
      const next = traveled <= fadeStart ? 1 : Math.max(0, 1 - (traveled - fadeStart) / (fadeEnd - fadeStart));
      setTocOpacity(next);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] flex-col justify-center px-5 py-20 md:px-6 md:py-24"
    >
      <div className="hero-atmosphere pointer-events-none absolute inset-0 -z-10" aria-hidden="true" />

      <div className="hero-copy">
        <p className="hero-kicker flex items-center gap-3 text-[13px] font-semibold tracking-[0.2em] text-[var(--accent)] md:text-[14px]">
          <span className="inline-block h-px w-10 bg-[var(--accent)]" aria-hidden="true" />
          Software &amp; design
        </p>

        <h1 className="max-w-[12ch] pt-6 text-[clamp(3.6rem,14vw,6.25rem)] font-bold leading-[0.9] tracking-[-0.04em]">
          Nischal Tamang
        </h1>

        <p className="pt-6 text-[20px] font-medium text-[var(--text-secondary)] md:text-[24px]">
          Software Engineer &amp; UI Designer
        </p>

        <p className="max-w-[38rem] pt-5 text-[17px] leading-relaxed text-[var(--text-muted)] md:text-[19px]">
          I build responsive web apps and clean interfaces focused on usability, performance, and clarity.
        </p>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-10">
          <button
            type="button"
            onClick={() => scrollTo('developments')}
            className="bg-[var(--accent)] px-6 py-3 text-[15px] font-semibold text-white transition hover:opacity-90"
          >
            View Work
          </button>
          <button
            type="button"
            onClick={() => scrollTo('contact')}
            className="text-[16px] font-medium text-[var(--text-muted)] transition hover:text-[var(--accent)]"
          >
            Contact
          </button>
        </div>

        <nav
          className="hero-toc mt-12 border-t border-[var(--border-soft)] pt-6 transition-opacity duration-200"
          style={{ opacity: tocOpacity, pointerEvents: tocOpacity < 0.08 ? 'none' : 'auto' }}
          aria-label="On this page"
        >
          <p className="pb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--text-subtle)]">
            On this page
          </p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {jumps.map((item, index) => (
              <li key={item.sectionId}>
                <button
                  type="button"
                  onClick={() => scrollTo(item.sectionId)}
                  className="group inline-flex items-baseline gap-2 text-[15px] text-[var(--text-secondary)] transition hover:text-[var(--accent)] md:text-[16px]"
                >
                  <span className="font-mono text-[11px] text-[var(--text-subtle)] group-hover:text-[var(--accent)]">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mt-10 flex items-center gap-4 text-[var(--text-subtle)]">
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
    </section>
  );
};

export default HomePage;
