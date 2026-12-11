import Image from 'next/image';
import Link from 'next/link';
import SectionMark from '@components/SectionMark';

type ProjectItem = {
  title: string;
  summary: string;
  kind: 'Build' | 'Design';
  href: string;
  hrefLabel: string;
  repoHref?: string;
  repoLabel?: string;
  tags: string[];
  image: string;
};

const projects: ProjectItem[] = [
  {
    title: 'Recommendation System',
    summary:
      'MERN app that recommends consultancies across Nepal and lets users compare institutions side by side.',
    kind: 'Build',
    href: 'https://glittering-pie-44eedd.netlify.app/',
    hrefLabel: 'Visit live site',
    tags: ['MERN', 'Recommendation', 'Full Stack'],
    image: '/assets/images/recommendation-system.png',
  },
  {
    title: 'Ai Face Attendance',
    summary:
      'Browser demo that enrolls faces via webcam, matches them in-page with face-api, and logs daily check-ins in localStorage — camera required, no backend.',
    kind: 'Build',
    href: 'https://ai-face-attendance-two.vercel.app/',
    hrefLabel: 'Visit live demo',
    repoHref: 'https://github.com/Nischal957905/Ai_Face_Attendance',
    repoLabel: 'View on GitHub',
    tags: ['React', 'face-api', 'Webcam'],
    image: '/assets/images/ai-face-attendance.png',
  },
  {
    title: 'Suresh Tamang Portfolio',
    summary:
      'Client site built for artist Suresh Tamang — Next.js galleries, lightbox, and light/dark theme on a custom domain.',
    kind: 'Build',
    href: 'https://tamangsuresh.com/',
    hrefLabel: 'Visit live site',
    tags: ['Next.js', 'Client Work', 'Gallery'],
    image: '/assets/images/suresh-portfolio.png',
  },
  {
    title: 'Portfolio Web UI',
    summary:
      'Figma portfolio UI focused on clear hierarchy and presenting skills without clutter.',
    kind: 'Design',
    href: 'https://www.figma.com/design/a4l4ZzEtPWG4LT46YCC9va/Artist--Portfolio?node-id=0-1&p=f&t=vKnC2MIttCzFroV6-0',
    hrefLabel: 'Open in Figma',
    tags: ['Portfolio', 'Figma', 'UI Design'],
    image: '/assets/images/fig1.png',
  },
  {
    title: 'Washing Center UI',
    summary:
      'Client UI in Figma for the washing center brand — layout, components, and responsive frames.',
    kind: 'Design',
    href: 'https://www.figma.com/file/Ld13tQSgjZZ9y1wyfwwL5f/Washing-Center-Design?type=design&node-id=0%3A1&mode=design&t=WcqA0tBKhoG9wxLS-1',
    hrefLabel: 'Open in Figma',
    tags: ['Client Work', 'Figma', 'Responsive'],
    image: '/assets/images/fig2.webp',
  },
];
const ProjectsPage = () => {
  return (
    <section id="work" className="doc-section px-5 py-16 text-[var(--text-primary)] md:px-6 md:py-20">
      <SectionMark index="04" label="Work" className="pb-6" />

      <h2 className="text-[clamp(2rem,5vw,2.75rem)] font-semibold leading-[1.1] tracking-tight">
        Work
      </h2>

      <ul className="mt-10 divide-y divide-[var(--border-soft)] border-y border-[var(--border-soft)]">
        {projects.map((project) => (
          <li key={project.title} className="py-7">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:gap-6">
              <Link
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
                className="relative block aspect-[16/10] w-full shrink-0 overflow-hidden border border-[var(--border-soft)] bg-[var(--surface-1)] sm:w-44 md:w-52"
              >
                <Image
                  src={project.image}
                  alt={`${project.title} preview`}
                  fill
                  sizes="(min-width: 640px) 208px, 100vw"
                  className="object-cover object-center transition duration-300 hover:opacity-90"
                />
              </Link>

              <div className="min-w-0 flex-1">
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
                  {project.repoHref && (
                    <Link
                      href={project.repoHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[14px] font-semibold text-[var(--accent)] transition hover:opacity-80 md:text-[15px]"
                    >
                      {project.repoLabel || 'View on GitHub'}
                    </Link>
                  )}
                  <span className="text-[13px] text-[var(--text-subtle)] md:text-[14px]">
                    {project.tags.join(' · ')}
                  </span>
                </div>
              </div>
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
