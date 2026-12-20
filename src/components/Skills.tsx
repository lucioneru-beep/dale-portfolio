const designSkills = {
  title: 'Design & Art',
  description: 'Tools and outputs for marketing, e-commerce, and illustration work.',
  items: [
    'Canva',
    'MediBang Paint Pro',
    'FireAlpaca',
    'Pubmats & Social Graphics',
    'Product Carousels & Banners',
    'Digital Illustration',
    'Short Ad Edits',
  ],
};

const devSkills = {
  title: 'Web Development',
  description: 'Tools used for responsive front-end implementation.',
  items: [
    'HTML / CSS / JavaScript',
    'React',
    'TypeScript',
    'Tailwind CSS',
    'Responsive UI',
    'API / DB Integration',
  ],
};

export default function Skills() {
  const groups = [designSkills, devSkills];

  return (
    <section id="skills" className="section-pad border-b border-line bg-paper scroll-mt-20">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="max-w-2xl">
          <p className="mb-3 text-sm font-medium tracking-wide text-muted">Skills</p>
          <h2 className="font-display text-3xl font-semibold tracking-tight text-ink md:text-4xl">
            Tools and capabilities
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted">
            A practical mix of design and front-end skills used in the projects above.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {groups.map((group) => (
            <div
              key={group.title}
              className="rounded-lg border border-line bg-paper p-6 md:p-7"
            >
              <h3 className="font-display text-2xl font-semibold tracking-tight text-ink">
                {group.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{group.description}</p>

              <ul className="mt-6 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded border border-line bg-sand/50 px-3 py-2 text-sm text-ink/85"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
