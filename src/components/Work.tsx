import { useMemo, useState } from 'react';
import { categories, projects, type Category, type Project } from '../data/projects';
import ProjectCard from './ProjectCard';

type Props = {
  onSelectProject: (project: Project) => void;
};

export default function Work({ onSelectProject }: Props) {
  const [active, setActive] = useState<'all' | Category>('all');

  const filtered = useMemo(() => {
    if (active === 'all') return projects;
    return projects.filter((p) => p.category === active);
  }, [active]);

  return (
    <section id="work" className="section-pad border-b border-line bg-paper scroll-mt-20">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="mb-3 text-sm font-medium tracking-wide text-muted">Selected Work</p>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-ink md:text-4xl">
              Projects
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted">
              A selection of design, web, and illustration work. Each project includes a short summary, my role, and the tools used.
              Digital art is kept in a separate tab.
            </p>
          </div>
          <p className="text-sm text-muted md:text-right">
            <span className="font-medium text-ink">{filtered.length}</span>{' '}
            {filtered.length === 1 ? 'project' : 'projects'}
          </p>
        </div>

        {/* Filter tabs */}
        <div className="mt-10 flex flex-wrap gap-2" role="tablist" aria-label="Project categories">
          {categories.map((cat) => {
            const isActive = active === cat.id;
            return (
              <button
                key={cat.id}
                role="tab"
                aria-selected={isActive}
                aria-controls="project-grid"
                onClick={() => setActive(cat.id)}
                className={`rounded-md px-4 py-2.5 text-sm font-medium transition-colors duration-150 ${
                  isActive
                    ? 'bg-ink text-paper'
                    : 'bg-sand text-muted hover:bg-sand hover:text-ink'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Grid */}
        <div
          id="project-grid"
          role="tabpanel"
          className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {filtered.map((project) => (
            <ProjectCard key={project.id} project={project} onSelect={onSelectProject} />
          ))}
        </div>
      </div>
    </section>
  );
}
