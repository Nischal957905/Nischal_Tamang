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
          I&apos;m a software engineer and UI designer who likes turning messy product problems into clear interfaces and reliable apps — from restaurant ordering flows at KCAL Kitchen to inventory systems at Buddha Tech.
        </p>
        <p>
          My strength is working across the stack and the screen: JavaScript, TypeScript, React, and Node on the build side, Figma when the UI needs to lead. I care about usability, performance, and visual clarity, and I&apos;m looking for freelance, collaboration, and full-time engineering work where that mix matters.
        </p>
      </div>

      <ul className="mt-9 flex flex-wrap items-center gap-x-3 gap-y-3 text-[var(--text-subtle)] sm:gap-x-4 md:gap-x-5">
        {tools.map((tool) => (
          <li
            key={tool.label}
            className="inline-flex h-10 w-10 items-center justify-center text-[22px] md:h-11 md:w-11 md:text-[24px]"
            title={tool.label}
          >
            <span className="sr-only">{tool.label}</span>
            <span className="flex h-[1em] w-[1em] items-center justify-center leading-none transition hover:text-[var(--text-secondary)]">
              {tool.icon}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default AboutPage;
