import Link from 'next/link';
import SectionMark from '@components/SectionMark';

type ProjectItem = {
  title: string;
  summary: string;
  kind: 'Build' | 'Design';
  href: string;
  hrefLabel: string;
  tags: string[];
};

const projects: ProjectItem[] = [
  {
    title: 'Recommendation System',
    summary:
      'Full-stack MERN app that recommends consultancies across Nepal and lets users compare institutions side by side.',
    kind: 'Build',
    href: 'https://github.com/Nischal957905/Recomendation_Comparison_System',
    hrefLabel: 'View on GitHub',
    tags: ['MERN', 'Full Stack'],
  },
  {
    title: 'Washing Center Website',
    summary:
      'Next.js business site for a washing center — services, story, and a clearer path for new customers.',
    kind: 'Build',
    href: 'https://aanand-washing-center.vercel.app/',
    hrefLabel: 'Visit live site',
    tags: ['Next.js', 'Business'],
  },
  {
    title: 'Portfolio Web UI',
    summary:
      'Figma UI for a personal portfolio focused on clear hierarchy and skill presentation.',
    kind: 'Design',
    href: 'https://www.figma.com/design/a4l4ZzEtPWG4LT46YCC9va/Artist--Portfolio?node-id=0-1&p=f&t=vKnC2MIttCzFroV6-0',
    hrefLabel: 'Open in Figma',
    tags: ['Figma', 'UI'],
  },
  {
    title: 'Washing Center UI',
    summary:
      'Client UI exploration in Figma for the washing center brand — layout, components, and responsive frames.',
    kind: 'Design',
    href: 'https://www.figma.com/file/Ld13tQSgjZZ9y1wyfwwL5f/Washing-Center-Design?type=design&node-id=0%3A1&mode=design&t=WcqA0tBKhoG9wxLS-1',
    hrefLabel: 'Open in Figma',
    tags: ['Figma', 'Client'],
  },
];

const ProjectsPage = () => {
  return (
    <section id="work" className="doc-section px-5 py-16 text-[var(--text-primary)] md:px-6 md:py-20">
      <SectionMark index="03" label="Work" className="pb-6" />

      <h2 className="max-w-[14ch] text-[clamp(2rem,5vw,2.75rem)] font-semibold leading-[1.1] tracking-tight">
        Selected projects.
      </h2>
      <p className="mt-4 max-w-[36rem] text-[17px] leading-relaxed text-[var(--text-muted)] md:text-[18px]">
        Builds and UI explorations — problem, approach, and a direct link out.
      </p>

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

            <p className="mt-3 max-w-[40rem] text-[16px] leading-relaxed text-[var(--text-muted)] md:text-[17px]">
              {project.summary}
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
