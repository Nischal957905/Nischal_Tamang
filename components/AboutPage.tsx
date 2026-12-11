import { ReactNode } from 'react';
import { FaReact, FaNodeJs } from 'react-icons/fa';
import {
  SiBehance,
  SiCanva,
  SiExpress,
  SiFigma,
  SiNextdotjs,
  SiTypescript,
} from 'react-icons/si';
import SectionMark from '@components/SectionMark';

const tools: { label: string; icon: ReactNode }[] = [
  { label: 'React', icon: <FaReact aria-hidden="true" /> },
  { label: 'Express', icon: <SiExpress aria-hidden="true" /> },
  { label: 'Next.js', icon: <SiNextdotjs aria-hidden="true" /> },
  { label: 'Node.js', icon: <FaNodeJs aria-hidden="true" /> },
  { label: 'TypeScript', icon: <SiTypescript aria-hidden="true" /> },
  { label: 'Figma', icon: <SiFigma aria-hidden="true" /> },
  { label: 'Behance', icon: <SiBehance aria-hidden="true" /> },
  { label: 'Canva', icon: <SiCanva aria-hidden="true" /> },
  {
    label: 'Adobe XD',
    icon: (
      <span aria-hidden="true" className="text-[11px] font-bold tracking-tight">
        Xd
      </span>
    ),
  },
];

const AboutPage = () => {
  return (
    <section id="about" className="doc-section px-5 py-16 text-[var(--text-primary)] md:px-6 md:py-20">
      <SectionMark index="01" label="About" className="pb-6" />

      <h2 className="max-w-[18ch] text-[clamp(2rem,5vw,2.75rem)] font-semibold leading-[1.1] tracking-tight">
        Full-stack engineering and interface design.
      </h2>

      <div className="mt-6 max-w-[40rem] space-y-5 text-[17px] leading-relaxed text-[var(--text-muted)] md:text-[18px]">
        <p>
          I build front-end and back-end websites and applications. Over more than 6 years in software engineering, I have focused on seamless, usable products — working with Node alongside React, Next.js, and Express.
        </p>
        <p>
          I also design user interfaces and experiences. Across more than 6 years of UI and UX work, I shape clear, attractive interfaces in Figma, with Adobe tools and Canva in the mix when the project needs them.
        </p>
      </div>

      <ul className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-4 text-[22px] text-[var(--text-subtle)] md:gap-x-6 md:text-[24px]">
        {tools.map((tool) => (
          <li key={tool.label} className="inline-flex items-center" title={tool.label}>
            <span className="sr-only">{tool.label}</span>
            <span className="transition hover:text-[var(--text-secondary)]">{tool.icon}</span>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default AboutPage;
