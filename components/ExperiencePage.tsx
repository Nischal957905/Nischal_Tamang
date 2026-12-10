import SectionMark from '@components/SectionMark';

type ExperienceItem = {
  role: string;
  company: string;
  period: string;
  highlights: string[];
};

const experiences: ExperienceItem[] = [
  {
    role: 'Full Stack Software Engineer',
    company: 'KCAL Kitchen Glasgow',
    period: 'July 2025 - Current',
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

      <h2 className="max-w-[16ch] text-[clamp(2rem,5vw,2.75rem)] font-semibold leading-[1.1] tracking-tight">
        Real-world engineering experience.
      </h2>
      <p className="mt-4 max-w-[36rem] text-[17px] leading-relaxed text-[var(--text-muted)] md:text-[18px]">
        I have worked on production websites and operational systems, improving usability, reliability, and business workflows.
      </p>

      <ol className="mt-10 divide-y divide-[var(--border-soft)] border-y border-[var(--border-soft)]">
        {experiences.map((item) => (
          <li key={`${item.company}-${item.role}`} className="py-7">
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
          </li>
        ))}
      </ol>
    </section>
  );
};

export default ExperiencePage;
