import SectionMark from '@components/SectionMark';

type ExperienceItem = {
  role: string;
  company: string;
  period: string;
  highlights: string[];
  tags?: string[];
};

const experiences: ExperienceItem[] = [
  {
    role: 'Founder & CTO',
    company: 'Nirvix Technology',
    period: '2025 — Present',
    highlights: [
      'Lead product and engineering direction for the company.',
      'Ship full-stack systems and mentor builders through hackathons and project delivery.',
    ],
    tags: ['Leadership', 'Full Stack'],
  },
  {
    role: 'Full Stack Software Engineer',
    company: 'KCAL Kitchen Glasgow',
    period: 'Jul 2025 — Present',
    highlights: [
      'Rebuilt the restaurant site and fixed checkout, content, and reliability issues.',
      'Shipped ordering, menu, and inventory features for staff and customers.',
    ],
    tags: ['Next.js', 'Full Stack'],
  },
  {
    role: 'Technical SEO / Full Stack Developer',
    company: 'TShaped Marketing',
    period: 'Oct 2024 — Present',
    highlights: [
      'Build and maintain performance-minded web experiences alongside technical SEO work.',
    ],
    tags: ['SEO', 'Full Stack'],
  },
  {
    role: 'Software Engineer',
    company: 'Nepal Climate Hub',
    period: 'Nov 2024 — Present',
    highlights: [
      'Contribute engineering work for climate-focused digital products and workflows.',
    ],
    tags: ['Software Engineering'],
  },
  {
    role: 'Frontend Engineer',
    company: 'Smart Contents',
    period: 'Oct 2024 — May 2025',
    highlights: [
      'Built and refined frontend interfaces for content-driven products.',
    ],
    tags: ['React', 'Frontend'],
  },
  {
    role: 'UX Engineer',
    company: 'Ncell',
    period: 'Jan 2024 — Sep 2024',
    highlights: [
      'Worked at the intersection of UX and engineering on product interfaces.',
    ],
    tags: ['UX', 'UI'],
  },
  {
    role: 'Software Engineer Intern',
    company: 'Buddha Tech',
    period: 'Jan 2023 — Jun 2023',
    highlights: [
      'Built and optimized a web inventory system for Buddha Air.',
      'Improved vehicle tracking accuracy, speed, and day-to-day usability.',
    ],
    tags: ['Web Apps'],
  },
  {
    role: 'IT Officer',
    company: 'Kantipur Management',
    period: 'Dec 2021 — Dec 2023',
    highlights: [
      'Supported IT operations and digital systems across the organization.',
    ],
    tags: ['IT Operations'],
  },
];

const ExperiencePage = () => {
  return (
    <section id="experience" className="doc-section px-5 py-16 text-[var(--text-primary)] md:px-6 md:py-20">
      <SectionMark index="02" label="Experience" className="pb-6" />

      <h2 className="max-w-[16ch] text-[clamp(2rem,5vw,2.75rem)] font-semibold leading-[1.1] tracking-tight">
        Roles and outcomes.
      </h2>
      <p className="mt-4 max-w-[36rem] text-[17px] leading-relaxed text-[var(--text-muted)] md:text-[18px]">
        Production websites, operational systems, and product interfaces — improving reliability, usability, and delivery.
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

            {item.tags && item.tags.length > 0 && (
              <p className="mt-4 text-[13px] text-[var(--text-subtle)] md:text-[14px]">
                {item.tags.join(' · ')}
              </p>
            )}
          </li>
        ))}
      </ol>
    </section>
  );
};

export default ExperiencePage;
