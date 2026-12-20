export default function About() {
  return (
    <section id="about" className="section-pad border-b border-line bg-sand/30 scroll-mt-20">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="grid gap-12 md:grid-cols-12 md:gap-10">
          <div className="min-w-0 md:col-span-5">
            <p className="mb-3 text-sm font-medium tracking-wide text-muted">About</p>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-ink md:text-4xl">
              Background
            </h2>

            <div className="mt-8 overflow-hidden rounded-lg border border-line bg-paper">
              <div className="relative aspect-[4/5] bg-sand">
                <img
                  src="/images/dale-1x1.png"
                  alt="Portrait of Dale"
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </div>
              <div className="border-t border-line px-4 py-3">
                <p className="font-display text-lg font-semibold text-ink">Dale</p>
                <p className="text-sm text-muted">BSIT &middot; Design &amp; Front-End</p>
              </div>
            </div>
          </div>

          <div className="min-w-0 md:col-span-7 md:pt-12">
            <div className="space-y-5 text-base leading-relaxed text-muted">
              <p>
                I&rsquo;m Dale, a graduating <span className="font-medium text-ink">Bachelor of Science in Information Technology (BSIT)</span> student
                with a focus on graphic design, front-end web development, and digital illustration.
              </p>
              <p>
                Through internship work in <span className="font-medium text-ink">multimedia marketing and web development</span>, I&rsquo;ve
                handled practical projects such as social media pubmats, e-commerce listings, and responsive web pages.
                I&rsquo;m comfortable working on both the visual side and the front-end implementation.
              </p>
              <p>
                I also have <span className="font-medium text-ink">onsite event and stall selling experience</span>, which helped me
                communicate clearly with customers, stay reliable during busy hours, and work well with a team.
              </p>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              <div className="rounded-lg border border-line bg-paper p-5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">Education</p>
                <p className="mt-2 text-sm font-medium text-ink">BS in Information Technology</p>
                <p className="mt-1 text-sm text-muted">Graduating student</p>
              </div>
              <div className="rounded-lg border border-line bg-paper p-5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">Focus</p>
                <p className="mt-2 text-sm font-medium text-ink">Design, Front-End &amp; Illustration</p>
                <p className="mt-1 text-sm text-muted">Visuals and interfaces for real use</p>
              </div>
              <div className="rounded-lg border border-line bg-paper p-5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">Experience</p>
                <p className="mt-2 text-sm font-medium text-ink">Internship &amp; Onsite Events</p>
                <p className="mt-1 text-sm text-muted">Multimedia marketing, web dev, and customer-facing sales</p>
              </div>
              <div className="rounded-lg border border-line bg-paper p-5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">Availability</p>
                <p className="mt-2 text-sm font-medium text-ink">Open to opportunities</p>
                <p className="mt-1 text-sm text-muted">Entry-level roles &amp; freelance commissions</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
