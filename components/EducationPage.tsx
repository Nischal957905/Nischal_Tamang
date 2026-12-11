import Image from 'next/image';
import SectionMark from '@components/SectionMark';

const degrees = [
  {
    degree: 'MS Computer Science',
    school: 'Avila University',
    logo: '/assets/images/logos/avila-mark.svg',
    logoClass: 'school-logo school-logo-avila',
  },
  {
    degree: 'BSc Software Engineering',
    school: 'University of Northampton',
    logo: '/assets/images/logos/northampton-uon.svg',
    logoClass: 'school-logo school-logo-northampton',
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
          <li key={`${item.degree}-${item.school}`} className="flex items-start gap-4 py-7 md:gap-5">
            <div className="mt-0.5 flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden border border-[var(--border-soft)] bg-[var(--surface-1)] md:h-14 md:w-14">
              <Image
                src={item.logo}
                alt={`${item.school} logo`}
                width={40}
                height={40}
                sizes="40px"
                className={`h-8 w-8 object-contain md:h-9 md:w-9 ${item.logoClass}`}
              />
            </div>
            <div className="min-w-0">
              <h3 className="text-[20px] font-semibold tracking-tight md:text-[22px]">
                {item.degree}
              </h3>
              <p className="pt-1 text-[16px] font-medium text-[var(--accent)] md:text-[17px]">
                {item.school}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
};

export default EducationPage;
