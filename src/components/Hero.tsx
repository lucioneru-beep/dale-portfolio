export default function Hero() {
  const handleScroll = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section id="top" className="border-b border-line bg-paper pt-28 md:pt-32">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 pb-12 md:grid-cols-12 md:px-8 md:pb-16 md:pt-10">
        <div className="min-w-0 md:col-span-7">
          <p className="text-sm font-medium tracking-wide text-muted">
            BSIT Graduate &middot; Philippines
          </p>

          <p className="mt-6 font-display text-lg font-medium tracking-tight text-ink md:text-xl">
            Dale Catibog
          </p>

          <h1 className="mt-3 font-display text-4xl font-semibold leading-[1.1] tracking-tight text-ink sm:text-5xl md:text-6xl">
            Front-End Developer, Graphic Designer &amp; Digital Illustrator.
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted md:text-lg">
            I create e-commerce visuals, marketing materials, and responsive websites.
            My work focuses on clear layouts, practical design, and clean implementation.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#work"
              onClick={(e) => {
                e.preventDefault();
                handleScroll('#work');
              }}
              className="inline-flex items-center gap-2 rounded-md bg-ink px-6 py-3 text-sm font-medium text-paper transition-colors hover:bg-accent"
            >
              View Work
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </a>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleScroll('#contact');
              }}
              className="inline-flex items-center rounded-md border border-line px-6 py-3 text-sm font-medium text-ink transition-colors hover:border-ink hover:bg-sand"
            >
              Contact
            </a>
            <a
              href="/CATIBOG-CV.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-line px-6 py-3 text-sm font-medium text-ink transition-colors hover:border-ink hover:bg-sand"
            >
              Download CV
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M12 3v12" />
                <path d="m7 11 5 5 5-5" />
                <path d="M5 19h14" />
              </svg>
            </a>
          </div>

          <p className="mt-8 text-sm text-muted">
            Open to entry-level roles and freelance commissions.
          </p>
        </div>

        <div className="min-w-0 md:col-span-5">
          <div className="border border-line bg-sand/40 p-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">At a glance</p>
            <dl className="mt-5 space-y-4">
              <div className="border-b border-line pb-4">
                <dt className="text-sm font-medium text-ink">Design</dt>
                <dd className="mt-1 text-sm leading-relaxed text-muted">Pubmats, e-commerce listings, banners, product visuals, and short ad edits.</dd>
              </div>
              <div className="border-b border-line pb-4">
                <dt className="text-sm font-medium text-ink">Front-End</dt>
                <dd className="mt-1 text-sm leading-relaxed text-muted">Responsive websites and UI using HTML/CSS/JS, React, TypeScript, and Tailwind.</dd>
              </div>
              <div className="border-b border-line pb-4">
                <dt className="text-sm font-medium text-ink">Illustration</dt>
                <dd className="mt-1 text-sm leading-relaxed text-muted">Character art, anatomy studies, and custom typography (shown in a separate gallery).</dd>
              </div>
              <div>
                <dt className="text-sm font-medium text-ink">Experience</dt>
                <dd className="mt-1 text-sm leading-relaxed text-muted">Internship work in multimedia marketing and web development, plus onsite event/stall selling.</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
