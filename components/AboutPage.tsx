import SectionMark from '@components/SectionMark';

const skills = [
  'TypeScript',
  'React',
  'Next.js',
  'Node.js',
  'Express',
  'Figma',
];

const AboutPage = () => {
  return (
    <section id="about" className="doc-section px-5 py-16 text-[var(--text-primary)] md:px-6 md:py-20">
      <SectionMark index="01" label="About" className="pb-6" />

      <h2 className="max-w-[18ch] text-[clamp(2rem,5vw,2.75rem)] font-semibold leading-[1.1] tracking-tight">
        Engineer and designer building for clarity.
      </h2>

      <div className="mt-6 max-w-[40rem] space-y-5 text-[17px] leading-relaxed text-[var(--text-muted)] md:text-[18px]">
        <p>
          I work across product engineering and interface design — shipping responsive web apps with a focus on usability, performance, and clean visual systems.
        </p>
        <p>
          Currently Founder &amp; CTO at Nirvix Technology. Outside client and product work, I mentor builders and still chase strong hackathon outcomes — 11 wins during university.
        </p>
      </div>

      <ul className="mt-8 flex flex-wrap gap-x-4 gap-y-2">
        {skills.map((skill) => (
          <li
            key={skill}
            className="text-[14px] font-medium text-[var(--text-secondary)] md:text-[15px]"
          >
            {skill}
          </li>
        ))}
      </ul>
    </section>
  );
};

export default AboutPage;
