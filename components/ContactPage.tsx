import Link from 'next/link';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import SectionMark from '@components/SectionMark';

const ContactPage = () => {
  return (
    <section id="contact" className="doc-section px-5 py-16 text-[var(--text-primary)] md:px-6 md:py-24">
      <SectionMark index="05" label="Contact" className="pb-6" />

      <p className="text-[13px] font-semibold uppercase tracking-[0.18em] text-[var(--accent)] md:text-[14px]">
        Let&apos;s connect
      </p>
      <h2 className="pt-3 text-[clamp(2rem,5vw,2.75rem)] font-semibold leading-[1.1] tracking-tight">
        Contact
      </h2>

      <p className="mt-5 max-w-[36rem] text-[17px] leading-relaxed text-[var(--text-secondary)] md:text-[18px]">
        Available for freelance projects, collaborations, and full-time software engineering roles.
      </p>
      <p className="mt-3 max-w-[36rem] text-[17px] leading-relaxed text-[var(--text-muted)] md:text-[18px]">
        Send a message or connect through one of the platforms below.
      </p>

      <div className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-4">
        <a
          href="mailto:nischalt80@gmail.com"
          className="touch-target inline-flex items-center bg-[var(--accent)] px-6 py-3 text-[15px] font-semibold text-white transition hover:opacity-90"
        >
          Email Me
        </a>
        <Link
          href="https://www.linkedin.com/in/nischal-tamang-072058240/"
          target="_blank"
          rel="noopener noreferrer"
          className="touch-icon inline-flex min-h-11 items-center gap-2.5 text-[16px] font-medium text-[var(--text-muted)] transition hover:text-[var(--accent)]"
        >
          <FaLinkedin className="text-[18px]" aria-hidden="true" /> LinkedIn
        </Link>
        <Link
          href="https://github.com/Nischal957905"
          target="_blank"
          rel="noopener noreferrer"
          className="touch-icon inline-flex min-h-11 items-center gap-2.5 text-[16px] font-medium text-[var(--text-muted)] transition hover:text-[var(--accent)]"
        >
          <FaGithub className="text-[18px]" aria-hidden="true" /> GitHub
        </Link>
      </div>
    </section>
  );
};

export default ContactPage;
