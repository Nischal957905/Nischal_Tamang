'use client';

import { useId, useState } from 'react';
import SectionMark from '@components/SectionMark';

type ExperienceItem = {
  role: string;
  company: string;
  period: string;
  badge?: string;
  summary: string;
};

const experiences: ExperienceItem[] = [
  {
    role: 'Full Stack Software Engineer',
    company: 'KCAL Kitchen Glasgow',
    period: 'July 2025 - Feb 2026',
    summary:
      'Redesigned and redeveloped key sections of KCal Kitchen (kcalkitchen.co.uk), improving website layouts, UI/UX, and core customer journeys. Optimized checkout and click-and-collect workflows to make meal selection, basket management, and order completion more reliable. Refined menu and meal presentations across restaurant and prepared-meal pages, while resolving functional issues and correcting misleading content to improve the overall browsing and ordering experience.',
  },
  {
    role: 'Software Engineer Intern',
    company: 'Buddha Tech',
    period: 'Jan 2023 - Jun 2023',
    summary:
      'Contributed to the development and maintenance of a legacy web-based inventory management system used by Buddha Air for daily operations. Improved and reorganized the existing codebase to enhance maintainability and scalability. Developed and updated workflows for vehicle inventory, stock management, billing, and order processing, while supporting staff operations, including employee records, pickup, and drop-off management.',
  },
  {
    role: 'Developer',
    company: 'Portfolio',
    period: 'Oct 2026 - Nov 2026',
    badge: 'Contract',
    summary:
      'Built a Next.js client site for artist Suresh Tamang with illustration galleries, lightbox viewing, and light/dark theme, shipped on a custom domain with responsive layouts across illustrations, portraits, sketches, and animation.',
  },
];

const ExperienceRow = ({
  item,
  open,
  onToggle,
}: {
  item: ExperienceItem;
  open: boolean;
  onToggle: () => void;
}) => {
  const panelId = useId();
  const buttonId = useId();

  return (
    <li className="py-5 sm:py-7">
      <button
        id={buttonId}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={onToggle}
        className="touch-target flex w-full cursor-pointer flex-col gap-2 py-1 text-left sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
      >
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <h3 className="text-[20px] font-semibold tracking-tight md:text-[22px]">
              {item.role}
            </h3>
            {item.badge && (
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--text-subtle)]">
                {item.badge}
              </span>
            )}
          </div>
          <p className="pt-1 text-[16px] font-medium text-[var(--accent)] md:text-[17px]">
            {item.company}
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-3 sm:justify-end">
          <p className="font-mono text-[12px] tracking-[0.06em] text-[var(--text-subtle)] sm:text-right">
            {item.period}
          </p>
          <span
            aria-hidden="true"
            className={`exp-chevron font-mono text-[12px] text-[var(--text-subtle)] ${
              open ? 'is-open' : ''
            }`}
          >
            ›
          </span>
        </div>
      </button>

      <div
        id={panelId}
        role="region"
        aria-labelledby={buttonId}
        className={`exp-panel ${open ? 'is-open' : ''}`}
      >
        <div className="exp-panel-inner">
          <p
            className="exp-panel-list max-w-[40rem] text-[16px] leading-relaxed text-[var(--text-muted)] md:text-[17px]"
            aria-hidden={!open}
          >
            {item.summary}
          </p>
        </div>
      </div>
    </li>
  );
};

const ExperiencePage = () => {
  const [openByIndex, setOpenByIndex] = useState<boolean[]>(() =>
    experiences.map((_, index) => index === 0),
  );

  return (
    <section id="experience" className="doc-section px-5 py-16 text-[var(--text-primary)] md:px-6 md:py-20">
      <SectionMark index="02" label="Experience" className="pb-6" />

      <h2 className="text-[clamp(2rem,5vw,2.75rem)] font-semibold leading-[1.1] tracking-tight">
        Experience
      </h2>
      <p className="mt-4 max-w-[36rem] text-[17px] leading-relaxed text-[var(--text-muted)] md:text-[18px]">
        Production sites and ops tools — clearer UX, fewer breakages, smoother workflows.
      </p>

      <ol className="mt-10 divide-y divide-[var(--border-soft)] border-y border-[var(--border-soft)]">
        {experiences.map((item, index) => (
          <ExperienceRow
            key={`${item.company}-${item.role}-${item.period}`}
            item={item}
            open={Boolean(openByIndex[index])}
            onToggle={() =>
              setOpenByIndex((current) =>
                current.map((isOpen, i) => (i === index ? !isOpen : isOpen)),
              )
            }
          />
        ))}
      </ol>
    </section>
  );
};

export default ExperiencePage;
