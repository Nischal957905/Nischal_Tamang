import SectionMark from '@components/SectionMark';

const degrees = [
  {
    degree: 'MS Computer Science',
    school: 'Avila University',
  },
  {
    degree: 'BSc Software Engineering',
    school: 'University of Northampton',
  },
];

const EducationPage = () => {
  return (
    <section id="education" className="doc-section px-5 py-16 text-[var(--text-primary)] md:px-6 md:py-20">
      <SectionMark index="03" label="Education" className="pb-6" />

      <h2 className="text-[clamp(2rem,5vw,2.75rem)] font-semibold leading-[1.1] tracking-tight">
        Education
      </h2>

      <ol className="mt-10 divide-y divide-[var(--border-soft)] border-y border-[var(--border-soft)]">
        {degrees.map((item) => (
          <li key={`${item.degree}-${item.school}`} className="py-7">
            <h3 className="text-[20px] font-semibold tracking-tight md:text-[22px]">
              {item.degree}
            </h3>
            <p className="pt-1 text-[16px] font-medium text-[var(--accent)] md:text-[17px]">
              {item.school}
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
};

export default EducationPage;
