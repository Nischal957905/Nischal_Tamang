'use client';

const HomePage = () => {
  const scrollTo = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] flex-col justify-center px-5 py-20 md:px-6 md:py-24"
    >
      <div className="hero-atmosphere pointer-events-none absolute inset-0 -z-10" aria-hidden="true" />

      <div className="hero-copy">
        <p className="hero-kicker flex items-center gap-3 text-[13px] font-semibold tracking-[0.2em] text-[var(--accent)] md:text-[14px]">
          <span className="inline-block h-px w-10 bg-[var(--accent)]" aria-hidden="true" />
          Software &amp; design
        </p>

        <h1 className="max-w-[12ch] pt-6 text-[clamp(3.6rem,14vw,6.25rem)] font-bold leading-[0.9] tracking-[-0.04em]">
          Nischal Tamang
        </h1>

        <p className="pt-6 text-[20px] font-medium text-[var(--text-secondary)] md:text-[24px]">
          Software Engineer &amp; UI Designer
        </p>

        <p className="max-w-[38rem] pt-5 text-[17px] leading-relaxed text-[var(--text-muted)] md:text-[19px]">
          I build responsive web apps and clean interfaces focused on usability, performance, and clarity.
        </p>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-10">
          <button
            type="button"
            onClick={() => scrollTo('developments')}
            className="bg-[var(--accent)] px-6 py-3 text-[15px] font-semibold text-white transition hover:opacity-90"
          >
            View Work
          </button>
          <button
            type="button"
            onClick={() => scrollTo('contact')}
            className="text-[16px] font-medium text-[var(--text-muted)] transition hover:text-[var(--accent)]"
          >
            Contact
          </button>
        </div>
      </div>

      <button
        type="button"
        onClick={() => scrollTo('about')}
        className="hero-scroll-hint mt-20 flex items-center gap-2 self-start text-[13px] font-medium tracking-[0.08em] text-[var(--text-subtle)] transition hover:text-[var(--text-secondary)] md:mt-24"
      >
        <span className="hero-scroll-dot inline-block h-1.5 w-1.5 rounded-full bg-[var(--accent)]" aria-hidden="true" />
        Scroll
      </button>
    </section>
  );
};

export default HomePage;
