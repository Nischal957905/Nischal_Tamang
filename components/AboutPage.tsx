import { ReactNode } from 'react';
import { FaJs, FaReact, FaNodeJs } from 'react-icons/fa';
import { SiFigma, SiTypescript } from 'react-icons/si';
import SectionMark from '@components/SectionMark';

const tools: { label: string; icon: ReactNode }[] = [
  { label: 'JavaScript', icon: <FaJs aria-hidden="true" /> },
  { label: 'React', icon: <FaReact aria-hidden="true" /> },
  { label: 'TypeScript', icon: <SiTypescript aria-hidden="true" /> },
  { label: 'Node.js', icon: <FaNodeJs aria-hidden="true" /> },
  { label: 'Figma', icon: <SiFigma aria-hidden="true" /> },
];

const AboutPage = () => {
  return (
    <section id="about" className="doc-section px-5 py-16 text-[var(--text-primary)] md:px-6 md:py-20">
      <SectionMark index="01" label="About" className="pb-6" />

      <h2 className="text-[clamp(2rem,5vw,2.75rem)] font-semibold leading-[1.1] tracking-tight">
        About
      </h2>

      <div className="mt-6 max-w-[40rem] space-y-5 text-[17px] leading-relaxed text-[var(--text-muted)] md:text-[18px]">
        <p>
          Over more than 6 years I have built front-end and back-end websites and apps — shipping usable products with JavaScript, TypeScript, React, and Node.
        </p>
        <p>
          I also design interfaces and experiences in Figma, keeping engineering and UI work tightly connected.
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
