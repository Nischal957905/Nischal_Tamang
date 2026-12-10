'use client';

const HomePage = () => {
  const scrollTo = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative flex min-h-[calc(100svh-3.5rem)] flex-col justify-center px-5 py-16 md:px-6 md:py-20"
    >
      <div className="hero-atmosphere pointer-events-none absolute inset-0 -z-10" aria-hidden="true" />

      <div className="hero-copy">
        <p className="hero-kicker flex items-center gap-3 text-[12px] font-semibold tracking-[0.2em] text-[var(--accent)]">
          <span className="inline-block h-px w-8 bg-[var(--accent)]" aria-hidden="true" />
          Software &amp; design
        </p>

        <h1 className="max-w-[14ch] pt-5 text-[clamp(2.85rem,11vw,4.6rem)] font-bold leading-[0.92] tracking-[-0.03em]">
          Nischal Tamang
        </h1>

        <p className="pt-5 text-[17px] font-medium text-[var(--text-secondary)] md:text-[18px]">
          Software Engineer &amp; UI Designer
        </p>

        <p className="max-w-[36rem] pt-4 text-[15px] leading-relaxed text-[var(--text-muted)] md:text-[16px]">
          I build responsive web apps and clean interfaces focused on usability, performance, and clarity.
        </p>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-3 pt-9">
          <button
            type="button"
            onClick={() => scrollTo('developments')}
            className="bg-[var(--accent)] px-5 py-2.5 text-[14px] font-semibold text-white transition hover:opacity-90"
          >
            View Work
          </button>
          <button
            type="button"
            onClick={() => scrollTo('contact')}
            className="text-[14px] font-medium text-[var(--text-muted)] transition hover:text-[var(--accent)]"
          >
            Contact
          </button>
        </div>
      </div>

      <button
        type="button"
        onClick={() => scrollTo('about')}
        className="hero-scroll-hint mt-16 flex items-center gap-2 self-start text-[12px] font-medium tracking-[0.08em] text-[var(--text-subtle)] transition hover:text-[var(--text-secondary)] md:mt-20"
      >
        <span className="hero-scroll-dot inline-block h-1.5 w-1.5 rounded-full bg-[var(--accent)]" aria-hidden="true" />
        Scroll
      </button>
    </section>
  );
};

export default HomePage;
