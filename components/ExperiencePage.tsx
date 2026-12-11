import SectionMark from '@components/SectionMark';

type ExperienceItem = {
  role: string;
  company: string;
  period: string;
  badge?: string;
  emphasis?: 'primary' | 'secondary';
  highlights: string[];
};

const experiences: ExperienceItem[] = [
  {
    role: 'Full Stack Software Engineer',
    company: 'KCAL Kitchen Glasgow',
    period: 'July 2025 - Feb 2026',
    emphasis: 'primary',
    highlights: [
      'Rebuilt the restaurant site and cleared checkout failures, bugs, and misleading content that blocked orders.',
      'Shipped ordering, menu, and inventory features for both customers and kitchen staff.',
    ],
  },
  {
    role: 'Software Engineer Intern',
    company: 'Buddha Tech',
    period: 'Jan 2023 - Jun 2023',
    emphasis: 'primary',
    highlights: [
      'Built and tuned a web inventory system for Buddha Air so stock stayed accurate in daily use.',
      'Made vehicle tracking faster and clearer, improving accuracy and day-to-day ops flow.',
    ],
  },
  {
    role: 'Developer',
    company: 'Portfolio',
    period: 'Oct 2026 - Nov 2026',
    badge: 'Contract',
    emphasis: 'secondary',
    highlights: [
      'Built a Next.js client site for artist Suresh Tamang with illustration galleries, lightbox viewing, and light/dark theme.',
      'Shipped a custom-domain portfolio with responsive layouts across illustrations, portraits, sketches, and animation.',
    ],
  },
];

const ExperiencePage = () => {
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
        {experiences.map((item) => {
          const secondary = item.emphasis === 'secondary';

          return (
            <li
              key={`${item.company}-${item.role}-${item.period}`}
              className={secondary ? 'py-5' : 'py-8 md:py-9'}
            >
              <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                <div>
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <h3
                      className={
                        secondary
                          ? 'text-[17px] font-medium tracking-tight text-[var(--text-muted)] md:text-[18px]'
                          : 'text-[20px] font-semibold tracking-tight md:text-[22px]'
                      }
                    >
                      {item.role}
                    </h3>
                    {item.badge && (
                      <span
                        className={
                          secondary
                            ? 'font-mono text-[9px] uppercase tracking-[0.16em] text-[var(--text-subtle)] opacity-70'
                            : 'font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--text-subtle)]'
                        }
                      >
                        {item.badge}
                      </span>
                    )}
                  </div>
                  <p
                    className={
                      secondary
                        ? 'pt-1 text-[14px] font-medium text-[var(--text-subtle)] md:text-[15px]'
                        : 'pt-1 text-[16px] font-medium text-[var(--accent)] md:text-[17px]'
                    }
                  >
                    {item.company}
                  </p>
                </div>
                <p
                  className={
                    secondary
                      ? 'shrink-0 font-mono text-[11px] tracking-[0.06em] text-[var(--text-subtle)] opacity-80 sm:text-right'
                      : 'shrink-0 font-mono text-[12px] tracking-[0.06em] text-[var(--text-subtle)] sm:text-right'
                  }
                >
                  {item.period}
                </p>
              </div>

              <ul className={secondary ? 'mt-3 space-y-1.5' : 'mt-4 space-y-2'}>
                {item.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className={
                      secondary
                        ? 'text-[14px] leading-relaxed text-[var(--text-subtle)] md:text-[15px]'
                        : 'text-[16px] leading-relaxed text-[var(--text-muted)] md:text-[17px]'
                    }
                  >
                    {highlight}
                  </li>
                ))}
              </ul>
            </li>
          );
        })}
      </ol>
    </section>
  );
};

export default ExperiencePage;
