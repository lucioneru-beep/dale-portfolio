const contactLinks = [
  {
    label: 'Email',
    value: 'dalecatibog@gmail.com',
    href: 'https://mail.google.com/mail/?view=cm&fs=1&to=dalecatibog@gmail.com',
    note: 'Best for project inquiries and opportunities',
  },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/dale-c-35a85a30a',
    href: 'https://www.linkedin.com/in/dale-c-35a85a30a',
    note: 'Professional profile and connections',
  },
  {
    label: 'JobStreet',
    value: 'ph.jobstreet.com/profiles/daleclarenz-catibog-npt3rjbglq',
    href: 'https://ph.jobstreet.com/profiles/daleclarenz-catibog-npt3rjbglq',
    note: 'Professional profile and work history',
  },
];

export default function Contact() {
  return (
    <section id="contact" className="section-pad bg-sand/30 scroll-mt-20">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="grid gap-10 md:grid-cols-12 md:gap-8">
          <div className="min-w-0 md:col-span-5">
            <p className="mb-3 text-sm font-medium tracking-wide text-muted">Contact</p>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-ink md:text-4xl">
              Get in touch
            </h2>
            <p className="mt-5 max-w-full text-[15px] leading-7 text-muted sm:max-w-prose sm:text-base sm:leading-relaxed">
              I&rsquo;m open to <span className="font-medium text-ink">entry-level roles</span> and{' '}
              <span className="font-medium text-ink">freelance commissions</span>. If you need help with design,
              front-end development, or both, feel free to reach out.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="https://mail.google.com/mail/?view=cm&fs=1&to=dalecatibog@gmail.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md bg-ink px-6 py-3 text-sm font-medium text-paper transition-colors hover:bg-accent"
              >
                Email Dale
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </a>
              <a
                href="/CATIBOG-CV.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-line bg-transparent px-6 py-3 text-sm font-medium text-ink transition-colors hover:bg-sand"
              >
                Download CV
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M12 3v12" />
                  <path d="m7 11 5 5 5-5" />
                  <path d="M5 19h14" />
                </svg>
              </a>
            </div>
            <p className="mt-4 text-sm text-muted">Available for new opportunities.</p>
          </div>

          <div className="min-w-0 md:col-span-7">
            <div className="grid gap-3">
              {contactLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.href.startsWith('mailto:') ? undefined : '_blank'}
                  rel={link.href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                  className="group flex min-w-0 items-start justify-between gap-4 rounded-lg border border-line bg-paper p-5 transition-colors hover:border-muted/40"
                >
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
                      {link.label}
                    </p>
                    <p className="mt-1 truncate text-base font-medium text-ink">{link.value}</p>
                    <p className="mt-1 text-sm text-muted">{link.note}</p>
                  </div>
                  <span className="mt-1 shrink-0 text-muted transition-colors group-hover:text-ink" aria-hidden="true">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M7 17 17 7" />
                      <path d="M7 7h10v10" />
                    </svg>
                  </span>
                </a>
              ))}
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
