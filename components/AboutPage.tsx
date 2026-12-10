import SectionMark from '@components/SectionMark';

const focuses = [
  {
    title: 'Develop',
    copy: [
      'I design both front-end and back-end websites. With the skills I have accumulated over more than 6 years of my software engineering journey, I build seamless applications.',
      'I expertise in node alongside modern frameworks like react, next and express. Check below whether I am fit for your work or not.',
    ],
    tools: ['React', 'Express', 'Next.js', 'Node.js', 'TypeScript'],
  },
  {
    title: 'Design',
    copy: [
      'I specialize in both user interface and user experience designs. With the skills I have accumulated over more than 6 years of my UI and UX journey, I build seamless and beautiful designs to attract users.',
      'I expertise in Figma alongside modern tools like adobe, and canva. Check below whether I am fit for your work or not.',
    ],
    tools: ['Figma', 'Behance', 'Canva', 'Adobe XD'],
  },
];

const AboutPage = () => {
  return (
    <section id="about" className="doc-section px-5 py-16 text-[var(--text-primary)] md:px-6 md:py-20">
      <SectionMark index="01" label="About" className="pb-6" />

      <h2 className="max-w-[16ch] text-[clamp(2rem,5vw,2.75rem)] font-semibold leading-[1.1] tracking-tight">
        More on what I do.
      </h2>

      <div className="mt-10 space-y-12">
        {focuses.map((focus) => (
          <div key={focus.title}>
            <h3 className="text-[22px] font-semibold tracking-tight md:text-[24px]">{focus.title}</h3>
            <div className="mt-4 max-w-[40rem] space-y-4 text-[17px] leading-relaxed text-[var(--text-muted)] md:text-[18px]">
              {focus.copy.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <p className="mt-4 text-[14px] text-[var(--text-subtle)] md:text-[15px]">
              {focus.tools.join(' · ')}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default AboutPage;
