import Link from 'next/link';
import SectionMark from '@components/SectionMark';

type ProjectItem = {
  title: string;
  intro: string;
  outro: string;
  kind: 'Build' | 'Design';
  href: string;
  hrefLabel: string;
  tags: string[];
};

const projects: ProjectItem[] = [
  {
    title: 'Recommendation System',
    intro: 'Fully responsive and functional full stack system built on top of MERN stack.',
    outro:
      'System allowing users to gain recommendation of consultancies all over Nepal as well as compare the desired institutions to find the one best fit for them.',
    kind: 'Build',
    href: 'https://github.com/Nischal957905/Recomendation_Comparison_System',
    hrefLabel: 'View on GitHub',
    tags: ['MERN', 'Recommendation', 'Full Stack'],
  },
  {
    title: 'Washing Center Website',
    intro: 'Fully responsive and functional full stack system built on top of NEXT.js.',
    outro:
      'Front-end as well as backend design for the owners of washing center to relay their services and stories to their customers, and a mean for them to attract new customers.',
    kind: 'Build',
    href: 'https://aanand-washing-center.vercel.app/',
    hrefLabel: 'Visit live site',
    tags: ['Next.js', 'Business Site', 'Responsive'],
  },
  {
    title: 'Portfolio Web UI',
    intro: 'Fully responsive and highly attractive design for the website project.',
    outro:
      'Personal portfolio design elevating user experience and relaying user skills up to the point. Tools like Figma, Canva, Adobe and others have been used.',
    kind: 'Design',
    href: 'https://www.figma.com/design/a4l4ZzEtPWG4LT46YCC9va/Artist--Portfolio?node-id=0-1&p=f&t=vKnC2MIttCzFroV6-0',
    hrefLabel: 'Open in Figma',
    tags: ['Portfolio', 'Figma', 'UI Design'],
  },
  {
    title: 'Washing Center UI',
    intro: 'Fully responsive and highly attractive design for the website of the client.',
    outro:
      'Elegant and Classic design with the help of tools like Figma, Canva, Adobe and much more.',
    kind: 'Design',
    href: 'https://www.figma.com/file/Ld13tQSgjZZ9y1wyfwwL5f/Washing-Center-Design?type=design&node-id=0%3A1&mode=design&t=WcqA0tBKhoG9wxLS-1',
    hrefLabel: 'Open in Figma',
    tags: ['Client Work', 'Figma', 'Responsive'],
  },
];

const ProjectsPage = () => {
  return (
    <section id="work" className="doc-section px-5 py-16 text-[var(--text-primary)] md:px-6 md:py-20">
      <SectionMark index="03" label="Work" className="pb-6" />

      <h2 className="max-w-[14ch] text-[clamp(2rem,5vw,2.75rem)] font-semibold leading-[1.1] tracking-tight">
        Some of my works.
      </h2>

      <ul className="mt-10 divide-y divide-[var(--border-soft)] border-y border-[var(--border-soft)]">
        {projects.map((project) => (
          <li key={project.title} className="py-7">
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <h3 className="text-[20px] font-semibold tracking-tight md:text-[22px]">
                <Link
                  href={project.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition hover:text-[var(--accent)]"
                >
                  {project.title}
                </Link>
              </h3>
              <span className="font-mono text-[11px] tracking-[0.12em] text-[var(--text-subtle)]">
                {project.kind}
              </span>
            </div>

            <p className="mt-3 max-w-[40rem] text-[16px] leading-relaxed text-[var(--text-secondary)] md:text-[17px]">
              {project.intro}
            </p>
            <p className="mt-2 max-w-[40rem] text-[16px] leading-relaxed text-[var(--text-muted)] md:text-[17px]">
              {project.outro}
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
              <Link
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[14px] font-semibold text-[var(--accent)] transition hover:opacity-80 md:text-[15px]"
              >
                {project.hrefLabel}
              </Link>
              <span className="text-[13px] text-[var(--text-subtle)] md:text-[14px]">
                {project.tags.join(' · ')}
              </span>
            </div>
          </li>
        ))}
      </ul>

      <p className="mt-6 text-[15px] text-[var(--text-muted)]">
        More on{' '}
        <Link
          href="https://github.com/Nischal957905"
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-[var(--accent)] transition hover:opacity-80"
        >
          GitHub
        </Link>
        .
      </p>
    </section>
  );
};

export default ProjectsPage;
