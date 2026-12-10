'use client';

const HomePage = () => {
  const scrollTo = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative px-5 pb-14 pt-10 md:px-6 lg:min-h-[100svh] lg:pb-20 lg:pt-16"
    >
      <div className="hero-atmosphere pointer-events-none absolute inset-0 -z-10 opacity-70 lg:opacity-40" aria-hidden="true" />

      <div className="hero-copy max-w-xl">
        {/* Mobile/tablet identity — desktop gets this from the sticky rail */}
        <div className="lg:hidden">
          <h1 className="text-[clamp(2.5rem,9vw,3.75rem)] font-bold tracking-tight leading-[0.95]">
            Nischal Tamang
          </h1>
          <p className="pt-4 text-[17px] font-medium text-[var(--text-secondary)]">
            Software Engineer &amp; UI Designer
          </p>
          <p className="max-w-[34rem] pt-4 text-[15px] leading-relaxed text-[var(--text-muted)]">
            I build responsive web apps and clean interfaces focused on usability, performance, and clarity.
          </p>
        </div>

        {/* Desktop: text-only intro without repeating the brand block */}
        <div className="hidden lg:block">
          <p className="text-[13px] font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
            Portfolio
          </p>
          <h1 className="sr-only">Nischal Tamang</h1>
          <p className="max-w-[32rem] pt-4 text-[28px] font-semibold leading-snug tracking-tight text-[var(--text-primary)]">
            Clean interfaces. Solid engineering. Work that holds up in production.
          </p>
          <p className="max-w-[30rem] pt-4 text-[15px] leading-relaxed text-[var(--text-muted)]">
            Selected projects and experience below — scroll, or jump from the left.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-3 pt-8">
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
    </section>
  );
};

export default HomePage;
