import { useEffect, useMemo, useState } from 'react';
import type { Project } from '../data/projects';

type Props = {
  project: Project;
  onSelect: (project: Project) => void;
};

const categoryLabels: Record<string, string> = {
  'design-ecom': 'Design & E-Commerce',
  web: 'Web Development',
  art: 'Digital Art',
};

const isVideo = (src?: string) => /\.(mp4|webm|mov|ogg)(\?.*)?$/i.test(src ?? '');
const isPdf = (src?: string) => /\.pdf(\?.*)?$/i.test(src ?? '');

export default function ProjectCard({ project, onSelect }: Props) {
  const images = useMemo(() => {
    const allCollections = [
      ...(project.collections ?? []),
      ...(project.bannerCollections ?? []),
      ...(project.paydayCollections ?? []),
      ...(project.tradeCollections ?? []),
      ...(project.displayRackCollections ?? []),
      ...(project.presentationCollections ?? []),
    ];
    if (allCollections.length > 0) {
      // if there's only one collection total, cycle through its images; otherwise cycle covers
      const source =
        allCollections.length === 1
          ? allCollections[0].images.map((img) => img.image)
          : allCollections.map((c) => c.cover.image);
      const list = source.filter((src): src is string => Boolean(src));
      return list.length > 0 ? list : (project.thumbnail.image ? [project.thumbnail.image] : []);
    }
    if (project.gallery && project.gallery.length > 0) {
      const list = project.gallery.map((g) => g.image).filter((src): src is string => Boolean(src));
      return list.length > 0 ? list : (project.thumbnail.image ? [project.thumbnail.image] : []);
    }
    return project.thumbnail.image ? [project.thumbnail.image] : [];
  }, [project]);

  const [index, setIndex] = useState(0);

  useEffect(() => {
    setIndex(0);
  }, [project.id]);

  useEffect(() => {
    if (images.length <= 1) return;
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % images.length);
    }, 3500);
    return () => window.clearInterval(id);
  }, [images]);

  const activeImage = images[index];

  return (
    <button
      type="button"
      onClick={() => onSelect(project)}
      className="group flex h-full flex-col overflow-hidden rounded-lg border border-line bg-paper text-left transition-colors duration-200 hover:border-muted/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      aria-label={`Open project details: ${project.title}`}
    >
      {/* Thumbnail */}
      <div className="relative overflow-hidden border-b border-line" style={{ background: project.thumbnail.gradient }}>
        <div className={`relative flex items-end p-4 ${activeImage ? 'aspect-[4/5]' : 'aspect-[4/3]'}`}>
          {images.length > 0 ? (
            isVideo(activeImage) ? (
              <video
                key={activeImage}
                src={activeImage}
                className="absolute inset-0 h-full w-full object-contain p-3"
                muted
                autoPlay
                loop
                playsInline
                preload="metadata"
              />
            ) : isPdf(activeImage) ? (
              <div className="absolute inset-0 flex items-center justify-center p-6">
                <div className="flex h-full w-full flex-col items-center justify-center rounded border border-line bg-paper/70 px-4 text-center">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="text-muted">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                    <path d="M14 2v6h6" />
                    <path d="M16 13H8" />
                    <path d="M16 17H8" />
                  </svg>
                  <p className="mt-3 text-sm font-medium text-ink/80">Presentation (PDF)</p>
                </div>
              </div>
            ) : (
              images.map((src, i) => (
                <img
                  key={src + i}
                  src={src}
                  alt={i === index ? project.title : ''}
                  aria-hidden={i === index ? undefined : true}
                  className={`absolute inset-0 h-full w-full object-contain p-3 transition-opacity duration-[1200ms] ease-in-out ${
                    i === index ? 'opacity-100' : 'opacity-0'
                  }`}
                  loading="lazy"
                />
              ))
            )
          ) : (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="flex h-[72%] w-[82%] items-center justify-center rounded border border-line bg-paper/55 px-4 text-center">
                <span className="text-xs font-medium tracking-wide text-muted">{project.thumbnail.label}</span>
              </div>
            </div>
          )}
          <div className="relative z-10 flex w-full items-end justify-end gap-3 pointer-events-none">
            {project.note && (
              <span className="rounded bg-ink px-2.5 py-1 text-[11px] font-medium tracking-wide text-paper">
                {project.note}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-5">
        <div className="mb-3 flex items-center justify-between gap-3">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
            {categoryLabels[project.category]}
          </p>
          <span className="text-muted transition-colors group-hover:text-ink" aria-hidden="true">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M7 17 17 7" />
              <path d="M7 7h10v10" />
            </svg>
          </span>
        </div>

        <h3 className="font-display text-xl font-semibold leading-snug tracking-tight text-ink">
          {project.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-muted line-clamp-2">
          {project.summary}
        </p>

        <div className="mt-4 border-t border-line/70 pt-4">
          <p className="text-xs text-muted">
            <span className="font-medium text-ink/80">Role:</span> {project.role}
          </p>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {project.tools.map((tool) => (
              <span
                key={tool}
                className="rounded border border-line bg-sand/60 px-2 py-1 text-[11px] text-muted"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>
      </div>
    </button>
  );
}
