import Link from 'next/link';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import SectionMark from '@components/SectionMark';

const ContactPage = () => {
  return (
    <section id="contact" className="doc-section px-5 py-16 text-[var(--text-primary)] md:px-6 md:py-24">
      <SectionMark index="04" label="Contact" className="pb-6" />

      <h2 className="max-w-[12ch] text-[clamp(2rem,5vw,2.75rem)] font-semibold leading-[1.1] tracking-tight">
        Let&apos;s work together.
      </h2>

      <p className="mt-5 max-w-[36rem] text-[17px] leading-relaxed text-[var(--text-muted)] md:text-[18px]">
        Open to freelance projects, collaborations, and full-time software engineering roles.
      </p>

      <div className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-3">
        <Link
          href="https://mail.google.com/mail/?view=cm&fs=1&tf=1&to=nischalt80@gmail.com"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-[var(--accent)] px-6 py-3 text-[15px] font-semibold text-white transition hover:opacity-90"
        >
          Email Me
        </Link>
        <Link
          href="https://www.linkedin.com/in/nischal-tamang-072058240/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-[16px] font-medium text-[var(--text-muted)] transition hover:text-[var(--accent)]"
        >
          <FaLinkedin /> LinkedIn
        </Link>
        <Link
          href="https://github.com/Nischal957905"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-[16px] font-medium text-[var(--text-muted)] transition hover:text-[var(--accent)]"
        >
          <FaGithub /> GitHub
        </Link>
      </div>

      <p className="mt-10 text-[14px] text-[var(--text-subtle)]">
        <Link
          href="mailto:nischalt80@gmail.com"
          className="transition hover:text-[var(--accent)]"
        >
          nischalt80@gmail.com
        </Link>
      </p>
    </section>
  );
};

export default ContactPage;
