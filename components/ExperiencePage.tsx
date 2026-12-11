import Image from 'next/image';
import SectionMark from '@components/SectionMark';

type ExperienceItem = {
  role: string;
  company: string;
  period: string;
  highlights: string[];
  logo?: string;
  logoClass?: string;
};

const experiences: ExperienceItem[] = [
  {
    role: 'Full Stack Software Engineer',
    company: 'KCAL Kitchen Glasgow',
    period: 'July 2025 - Feb 2026',
    logo: '/assets/images/logos/kcal-kitchen.png',
    logoClass: 'company-logo company-logo-kcal',
    highlights: [
      'Redesigned and developed the restaurant website, fixing bugs, checkout errors, and misleading content.',
      'Built client and customer features for online ordering, menu browsing, and inventory management.',
    ],
  },
  {
    role: 'Software Engineer Intern',
    company: 'Buddha Tech',
    period: 'Jan 2023 - Jun 2023',
    highlights: [
      'Developed and optimized a web-based inventory management system for Buddha Air.',
      'Improved vehicle tracking speed, accuracy, usability, and operational workflow quality.',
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
        I have worked on production websites and operational systems, improving usability, reliability, and business workflows.
      </p>

      <ol className="mt-10 divide-y divide-[var(--border-soft)] border-y border-[var(--border-soft)]">
        {experiences.map((item) => (
          <li key={`${item.company}-${item.role}`} className="py-7">
            <div className="flex items-start gap-4 md:gap-5">
              {item.logo ? (
                <div className="mt-0.5 flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden border border-[var(--border-soft)] bg-[var(--surface-1)] md:h-14 md:w-14">
                  <Image
                    src={item.logo}
                    alt={`${item.company} logo`}
                    width={40}
                    height={40}
                    className={`h-8 w-8 object-contain md:h-9 md:w-9 ${item.logoClass ?? ''}`}
                  />
                </div>
              ) : null}

              <div className="min-w-0 flex-1">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                  <div>
                    <h3 className="text-[20px] font-semibold tracking-tight md:text-[22px]">
                      {item.role}
                    </h3>
                    <p className="pt-1 text-[16px] font-medium text-[var(--accent)] md:text-[17px]">
                      {item.company}
                    </p>
                  </div>
                  <p className="shrink-0 font-mono text-[12px] tracking-[0.06em] text-[var(--text-subtle)] sm:text-right">
                    {item.period}
                  </p>
                </div>

                <ul className="mt-4 space-y-2">
                  {item.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="text-[16px] leading-relaxed text-[var(--text-muted)] md:text-[17px]"
                    >
                      {highlight}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
};

export default ExperiencePage;
