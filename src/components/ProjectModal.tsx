import { useEffect, useRef, useState } from 'react';
import type { Project, ProjectCollection } from '../data/projects';

type Props = {
  project: Project;
  onClose: () => void;
};

const categoryLabels: Record<string, string> = {
  'design-ecom': 'Design & E-Commerce',
  web: 'Web Development',
  art: 'Digital Art',
};

const isVideo = (src?: string) => /\.(mp4|webm|mov|ogg)(\?.*)?$/i.test(src ?? '');
const isPdf = (src?: string) => /\.pdf(\?.*)?$/i.test(src ?? '');

export default function ProjectModal({ project, onClose }: Props) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const previousFocus = useRef<HTMLElement | null>(null);
  const [activeCollection, setActiveCollection] = useState<ProjectCollection | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const openCollection = (collection: ProjectCollection) => {
    setActiveCollection(collection);
    setActiveIndex(0);
  };

  const closeCarousel = () => {
    setActiveCollection(null);
    setActiveIndex(0);
  };

  const showPrev = () => {
    if (!activeCollection) return;
    setActiveIndex((i) => (i - 1 + activeCollection.images.length) % activeCollection.images.length);
  };

  const showNext = () => {
    if (!activeCollection) return;
    setActiveIndex((i) => (i + 1) % activeCollection.images.length);
  };

  const activeCollectionRef = useRef<ProjectCollection | null>(null);
  activeCollectionRef.current = activeCollection;

  useEffect(() => {
    previousFocus.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      const current = activeCollectionRef.current;
      if (e.key === 'Escape') {
        e.preventDefault();
        if (current) {
          setActiveCollection(null);
          setActiveIndex(0);
        } else {
          onClose();
        }
        return;
      }
      if (current) {
        if (e.key === 'ArrowLeft') {
          e.preventDefault();
          setActiveIndex((i) => (i - 1 + current.images.length) % current.images.length);
        } else if (e.key === 'ArrowRight') {
          e.preventDefault();
          setActiveIndex((i) => (i + 1) % current.images.length);
        }
        return;
      }
      if (e.key === 'Tab') {
        const panel = panelRef.current;
        if (!panel) return;
        const focusable = panel.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey) {
          if (document.activeElement === first) {
            e.preventDefault();
            last.focus();
          }
        } else {
          if (document.activeElement === last) {
            e.preventDefault();
            first.focus();
          }
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
      previousFocus.current?.focus?.();
    };
  }, [onClose]);

  const activeImage = activeCollection ? activeCollection.images[activeIndex] : null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={panelRef}
        className="animate-fade-up relative max-h-[88vh] w-full max-w-4xl overflow-y-auto rounded-lg border border-line bg-paper shadow-xl"
      >
        {!(project.link && project.category === 'web') && (
          <div className="relative border-b border-line" style={{ background: project.thumbnail.gradient }}>
            <div className={`relative flex items-end p-6 sm:p-8 ${project.thumbnail.image ? 'aspect-[4/5] sm:aspect-[16/10]' : 'aspect-[16/9] sm:aspect-[21/9]'}`}>
              {project.thumbnail.image ? (
                isVideo(project.thumbnail.image) ? (
                  <video
                    src={project.thumbnail.image}
                    className="absolute inset-0 h-full w-full object-contain p-4 sm:p-6"
                    muted
                    autoPlay
                    loop
                    playsInline
                    controls
                  />
                ) : (
                  <img
                    src={project.thumbnail.image}
                    alt={project.title}
                    className="absolute inset-0 h-full w-full object-contain p-4 sm:p-6"
                  />
                )
              ) : (
                <div className="absolute inset-0 flex items-center justify-center p-6">
                  <div className="flex h-full w-full max-w-2xl items-center justify-center rounded border border-line bg-paper/55 px-6 text-center">
                    <div>
                      <p className="text-sm font-medium text-ink/75">{project.thumbnail.label}</p>
                      <p className="mt-1 text-xs text-muted">Placeholder media slot — replace with a project screenshot or image.</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-md border border-line bg-paper/95 text-ink transition-colors hover:bg-ink hover:text-paper"
              aria-label="Close project details"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
                <path d="M6 6l12 12" />
                <path d="M18 6 6 18" />
              </svg>
            </button>
          </div>
        )}

        {/* Live preview */}
        {project.link && project.category === 'web' && (
          <div className="border-b border-line">
            <div className="flex items-start justify-between gap-4 px-6 pt-5 sm:px-8">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
                  {categoryLabels[project.category]}
                </p>
                <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
                  {project.title}
                </h2>
              </div>
              <div className="flex items-center gap-3">
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden text-sm font-medium text-accent hover:underline sm:inline-flex"
                >
                  Open full site
                </a>
                <button
                  ref={closeRef}
                  type="button"
                  onClick={onClose}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-line bg-paper/95 text-ink transition-colors hover:bg-ink hover:text-paper"
                  aria-label="Close project details"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
                    <path d="M6 6l12 12" />
                    <path d="M18 6 6 18" />
                  </svg>
                </button>
              </div>
            </div>
            <div className="px-6 pb-8 pt-4 sm:px-8">
              <div className="overflow-hidden rounded-lg border border-line bg-paper">
                <iframe
                  src={project.link}
                  title={`${project.title} live preview`}
                  className="h-[72vh] min-h-[420px] w-full bg-paper"
                  loading="lazy"
                />
              </div>
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex text-sm font-medium text-accent hover:underline sm:hidden"
              >
                Open full site
              </a>
            </div>
          </div>
        )}

        {/* Body */}
        <div className="grid gap-8 p-6 sm:p-8 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-7">
            {!(project.link && project.category === 'web') && (
              <>
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
                  {categoryLabels[project.category]}
                </p>
                <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
                  {project.title}
                </h2>
              </>
            )}
            <p className={`${project.link && project.category === 'web' ? '' : 'mt-5'} text-base leading-relaxed text-muted`}>{project.details}</p>

            <div className="mt-8">
              <h3 className="text-sm font-semibold tracking-wide text-ink">Highlights</h3>
              <ul className="mt-4 space-y-3">
                {project.highlights.map((item) => (
                  <li key={item} className="flex gap-3 text-sm leading-relaxed text-muted">
                    <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-ink/35" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="md:col-span-5">
            <div className="rounded-lg border border-line bg-sand/40 p-5">
              <dl className="space-y-5">
                <div>
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">Role</dt>
                  <dd className="mt-2 text-sm leading-relaxed text-ink">{project.role}</dd>
                </div>
                <div>
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">Tools</dt>
                  <dd className="mt-2 flex flex-wrap gap-2">
                    {project.tools.map((tool) => (
                      <span
                        key={tool}
                        className="rounded border border-line bg-paper px-2.5 py-1 text-xs text-muted"
                      >
                        {tool}
                      </span>
                    ))}
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">Category</dt>
                  <dd className="mt-2 text-sm text-ink">{categoryLabels[project.category]}</dd>
                </div>
              </dl>
            </div>

            {project.link && (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-2 rounded-md bg-ink px-5 py-3 text-sm font-medium text-paper transition-colors hover:bg-accent"
              >
                Visit Site
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M7 17 17 7" />
                  <path d="M7 7h10v10" />
                </svg>
              </a>
            )}

            {project.note === 'Case study' && (
              <div className="mt-5 rounded-lg border border-line bg-paper p-5">
                <p className="text-sm font-semibold text-ink">Meta case study</p>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  This portfolio was designed and built as a front-end project, with responsive layout,
                  filterable project data, and accessible modal interactions.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Collections (category -> carousel) */}
        {project.collections && project.collections.length > 0 && (
          <div className="border-t border-line px-6 pb-8 pt-6 sm:px-8">
            <div className="flex items-end justify-between gap-4">
              <div>
                <h3 className="font-display text-xl font-semibold tracking-tight text-ink">Categories</h3>
                <p className="mt-2 text-sm text-muted">
                  Select a category to view the images.
                </p>
              </div>
              <span className="text-xs text-muted">{project.collections.length} {project.collections.length === 1 ? 'category' : 'categories'}</span>
            </div>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {project.collections.map((collection) => (
                <button
                  key={collection.name}
                  type="button"
                  onClick={() => openCollection(collection)}
                  className="group overflow-hidden rounded-lg border border-line bg-paper text-left transition-colors hover:border-muted/40"
                >
                  <div className="relative aspect-[4/5] bg-sand">
                    {collection.cover.image ? (
                      <img
                        src={collection.cover.image}
                        alt={`${collection.name} cover`}
                        className="absolute inset-0 h-full w-full object-contain p-3 transition-transform duration-300 group-hover:scale-[1.01]"
                        loading="lazy"
                      />
                    ) : null}
                  </div>
                  <div className="flex items-center justify-between gap-3 border-t border-line px-4 py-3">
                    <div>
                      <p className="text-sm font-medium text-ink">{collection.name}</p>
                      <p className="mt-0.5 text-xs text-muted">{collection.images.length} designs</p>
                    </div>
                    <span className="text-muted group-hover:text-ink" aria-hidden="true">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 12h14" />
                        <path d="m12 5 7 7-7 7" />
                      </svg>
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Banner collections */}
        {project.bannerCollections && project.bannerCollections.length > 0 && (
          <div className="border-t border-line px-6 pb-8 pt-6 sm:px-8">
            <div className="flex items-end justify-between gap-4">
              <div>
                <h3 className="font-display text-xl font-semibold tracking-tight text-ink">Store Banners</h3>
                <p className="mt-2 text-sm text-muted">
                  Select a banner category to view the full set.
                </p>
              </div>
              <span className="text-xs text-muted">{project.bannerCollections.length} categories</span>
            </div>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {project.bannerCollections.map((collection) => (
                <button
                  key={collection.name}
                  type="button"
                  onClick={() => openCollection(collection)}
                  className="group overflow-hidden rounded-lg border border-line bg-paper text-left transition-colors hover:border-muted/40"
                >
                  <div className="relative aspect-[4/5] bg-sand">
                    {collection.cover.image ? (
                      <img
                        src={collection.cover.image}
                        alt={`${collection.name} banner cover`}
                        className="absolute inset-0 h-full w-full object-contain p-3 transition-transform duration-300 group-hover:scale-[1.01]"
                        loading="lazy"
                      />
                    ) : null}
                  </div>
                  <div className="flex items-center justify-between gap-3 border-t border-line px-4 py-3">
                    <div>
                      <p className="text-sm font-medium text-ink">{collection.name}</p>
                      <p className="mt-0.5 text-xs text-muted">{collection.images.length} banners</p>
                    </div>
                    <span className="text-muted group-hover:text-ink" aria-hidden="true">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 12h14" />
                        <path d="m12 5 7 7-7 7" />
                      </svg>
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Presentations */}
        {project.presentationCollections && project.presentationCollections.length > 0 && (
          <div className="border-t border-line px-6 pb-8 pt-6 sm:px-8">
            <div className="flex items-end justify-between gap-4">
              <div>
                <h3 className="font-display text-xl font-semibold tracking-tight text-ink">Presentations</h3>
                <p className="mt-2 text-sm text-muted">
                  Select a presentation to view.
                </p>
              </div>
              <span className="text-xs text-muted">{project.presentationCollections.length} {project.presentationCollections.length === 1 ? 'item' : 'items'}</span>
            </div>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {project.presentationCollections.map((collection) => (
                <button
                  key={collection.name}
                  type="button"
                  onClick={() => openCollection(collection)}
                  className="group overflow-hidden rounded-lg border border-line bg-paper text-left transition-colors hover:border-muted/40"
                >
                  <div className="relative aspect-[4/5] bg-sand">
                    {collection.cover.image ? (
                      <img
                        src={collection.cover.image}
                        alt={`${collection.name} cover`}
                        className="absolute inset-0 h-full w-full object-contain p-3 transition-transform duration-300 group-hover:scale-[1.01]"
                        loading="lazy"
                      />
                    ) : null}
                  </div>
                  <div className="flex items-center justify-between gap-3 border-t border-line px-4 py-3">
                    <div>
                      <p className="text-sm font-medium text-ink">{collection.name}</p>
                      <p className="mt-0.5 text-xs text-muted">{collection.images.length} slides</p>
                    </div>
                    <span className="text-muted group-hover:text-ink" aria-hidden="true">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 12h14" />
                        <path d="m12 5 7 7-7 7" />
                      </svg>
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Display rack */}
        {project.displayRackCollections && project.displayRackCollections.length > 0 && (
          <div className="border-t border-line px-6 pb-8 pt-6 sm:px-8">
            <div className="flex items-end justify-between gap-4">
              <div>
                <h3 className="font-display text-xl font-semibold tracking-tight text-ink">Display Rack</h3>
                <p className="mt-2 text-sm text-muted">
                  Select a display rack category to view the designs.
                </p>
              </div>
              <span className="text-xs text-muted">{project.displayRackCollections.length} categories</span>
            </div>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {project.displayRackCollections.map((collection) => (
                <button
                  key={collection.name}
                  type="button"
                  onClick={() => openCollection(collection)}
                  className="group overflow-hidden rounded-lg border border-line bg-paper text-left transition-colors hover:border-muted/40"
                >
                  <div className="relative aspect-[4/5] bg-sand">
                    {collection.cover.image ? (
                      <img
                        src={collection.cover.image}
                        alt={`${collection.name} cover`}
                        className="absolute inset-0 h-full w-full object-contain p-3 transition-transform duration-300 group-hover:scale-[1.01]"
                        loading="lazy"
                      />
                    ) : null}
                  </div>
                  <div className="flex items-center justify-between gap-3 border-t border-line px-4 py-3">
                    <div>
                      <p className="text-sm font-medium text-ink">{collection.name}</p>
                      <p className="mt-0.5 text-xs text-muted">{collection.images.length} {collection.images.length === 1 ? 'image' : 'images'}</p>
                    </div>
                    <span className="text-muted group-hover:text-ink" aria-hidden="true">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 12h14" />
                        <path d="m12 5 7 7-7 7" />
                      </svg>
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Modern trade banners */}
        {project.tradeCollections && project.tradeCollections.length > 0 && (
          <div className="border-t border-line px-6 pb-8 pt-6 sm:px-8">
            <div className="flex items-end justify-between gap-4">
              <div>
                <h3 className="font-display text-xl font-semibold tracking-tight text-ink">Modern Trade Banners</h3>
                <p className="mt-2 text-sm text-muted">
                  Select a location to view the banner designs.
                </p>
              </div>
              <span className="text-xs text-muted">{project.tradeCollections.length} locations</span>
            </div>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {project.tradeCollections.map((collection) => (
                <button
                  key={collection.name}
                  type="button"
                  onClick={() => openCollection(collection)}
                  className="group overflow-hidden rounded-lg border border-line bg-paper text-left transition-colors hover:border-muted/40"
                >
                  <div className="relative aspect-[4/5] bg-sand">
                    {collection.cover.image ? (
                      <img
                        src={collection.cover.image}
                        alt={`${collection.name} banner cover`}
                        className="absolute inset-0 h-full w-full object-contain p-3 transition-transform duration-300 group-hover:scale-[1.01]"
                        loading="lazy"
                      />
                    ) : null}
                  </div>
                  <div className="flex items-center justify-between gap-3 border-t border-line px-4 py-3">
                    <div>
                      <p className="text-sm font-medium text-ink">{collection.name}</p>
                      <p className="mt-0.5 text-xs text-muted">{collection.images.length} {collection.images.length === 1 ? 'banner' : 'banners'}</p>
                    </div>
                    <span className="text-muted group-hover:text-ink" aria-hidden="true">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 12h14" />
                        <path d="m12 5 7 7-7 7" />
                      </svg>
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Payday sale banners */}
        {project.paydayCollections && project.paydayCollections.length > 0 && (
          <div className="border-t border-line px-6 pb-8 pt-6 sm:px-8">
            <div className="flex items-end justify-between gap-4">
              <div>
                <h3 className="font-display text-xl font-semibold tracking-tight text-ink">Payday Sale Banners</h3>
                <p className="mt-2 text-sm text-muted">
                  Select a month to view the payday sale banner designs.
                </p>
              </div>
              <span className="text-xs text-muted">{project.paydayCollections.length} categories</span>
            </div>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {project.paydayCollections.map((collection) => (
                <button
                  key={collection.name}
                  type="button"
                  onClick={() => openCollection(collection)}
                  className="group overflow-hidden rounded-lg border border-line bg-paper text-left transition-colors hover:border-muted/40"
                >
                  <div className="relative aspect-[4/5] bg-sand">
                    {collection.cover.image ? (
                      <img
                        src={collection.cover.image}
                        alt={`${collection.name} banner cover`}
                        className="absolute inset-0 h-full w-full object-contain p-3 transition-transform duration-300 group-hover:scale-[1.01]"
                        loading="lazy"
                      />
                    ) : null}
                  </div>
                  <div className="flex items-center justify-between gap-3 border-t border-line px-4 py-3">
                    <div>
                      <p className="text-sm font-medium text-ink">{collection.name}</p>
                      <p className="mt-0.5 text-xs text-muted">{collection.images.length} banners</p>
                    </div>
                    <span className="text-muted group-hover:text-ink" aria-hidden="true">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 12h14" />
                        <path d="m12 5 7 7-7 7" />
                      </svg>
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Gallery (for illustration project) */}
        {project.gallery && project.gallery.length > 0 && (
          <div className="border-t border-line px-6 pb-8 pt-6 sm:px-8">
            <div className="flex items-end justify-between gap-4">
              <div>
                <h3 className="font-display text-xl font-semibold tracking-tight text-ink">Gallery</h3>
                <p className="mt-2 text-sm text-muted">
                  Selected illustration work. Replace these placeholders with your own image files.
                </p>
              </div>
              <span className="text-xs text-muted">{project.gallery.length} pieces</span>
            </div>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {project.gallery.map((item, idx) => (
                <button
                  key={item.label + '-' + idx}
                  type="button"
                  onClick={() => {
                    setActiveCollection({
                      name: project.title,
                      cover: project.gallery![0],
                      images: project.gallery!,
                    });
                    setActiveIndex(idx);
                  }}
                  className="group overflow-hidden rounded-lg border border-line bg-paper text-left transition-colors hover:border-muted/40"
                >
                  <div
                    className="relative flex aspect-[4/5] items-end p-4"
                    style={{ background: item.gradient }}
                  >
                    {item.image ? (
                      isVideo(item.image) ? (
                        <video
                          src={item.image}
                          className="absolute inset-0 h-full w-full object-contain p-2"
                          muted
                          autoPlay
                          loop
                          playsInline
                          preload="metadata"
                        />
                      ) : isPdf(item.image) ? (
                        <div className="absolute inset-0 flex items-center justify-center p-6">
                          <div className="flex h-full w-full flex-col items-center justify-center rounded border border-line bg-paper/70 px-4 text-center">
                            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="text-muted">
                              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                              <path d="M14 2v6h6" />
                              <path d="M16 13H8" />
                              <path d="M16 17H8" />
                            </svg>
                            <p className="mt-3 text-sm font-medium text-ink/80">PDF Presentation</p>
                            <p className="mt-1 text-xs text-muted">Click to open</p>
                          </div>
                        </div>
                      ) : (
                        <img
                          src={item.image}
                          alt={item.label}
                          className="absolute inset-0 h-full w-full object-contain p-2 transition-transform duration-300 group-hover:scale-[1.01]"
                          loading="lazy"
                        />
                      )
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center p-6">
                        <div className="flex h-full w-full items-center justify-center rounded border border-line bg-paper/55">
                          <span className="text-xs text-muted">Image placeholder</span>
                        </div>
                      </div>
                    )}
                    {null}
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Illustrated skits */}
        {project.skits && project.skits.length > 0 && (
          <div className="border-t border-line px-6 pb-8 pt-6 sm:px-8">
            <div className="flex items-end justify-between gap-4">
              <div>
                <h3 className="font-display text-xl font-semibold tracking-tight text-ink">Illustrated Skits</h3>
                <p className="mt-2 text-sm text-muted">
                  Short illustrated video skits.
                </p>
              </div>
              <span className="text-xs text-muted">{project.skits.length} {project.skits.length === 1 ? 'skit' : 'skits'}</span>
            </div>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {project.skits.map((item, idx) => (
                <button
                  key={item.label + '-' + idx}
                  type="button"
                  onClick={() => {
                    setActiveCollection({
                      name: 'Illustrated Skits',
                      cover: project.skits![0],
                      images: project.skits!,
                    });
                    setActiveIndex(idx);
                  }}
                  className="group overflow-hidden rounded-lg border border-line bg-paper text-left transition-colors hover:border-muted/40"
                >
                  <div
                    className="relative flex aspect-[16/10] items-end overflow-hidden p-4"
                    style={{ background: item.gradient }}
                  >
                    {item.image ? (
                      isVideo(item.image) ? (
                        <video
                          src={item.image}
                          className="absolute inset-[-2px] h-[calc(100%+4px)] w-[calc(100%+4px)] object-cover"
                          muted
                          autoPlay
                          loop
                          playsInline
                          preload="metadata"
                        />
                      ) : (
                        <img
                          src={item.image}
                          alt={item.label}
                          className="absolute inset-0 h-full w-full object-contain p-2 transition-transform duration-300 group-hover:scale-[1.01]"
                          loading="lazy"
                        />
                      )
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center p-6">
                        <div className="flex h-full w-full items-center justify-center rounded border border-line bg-paper/55">
                          <span className="text-xs text-muted">Video placeholder</span>
                        </div>
                      </div>
                    )}
                  </div>
                  <div className="border-t border-line px-4 py-3">
                    <p className="text-sm font-medium text-ink">{item.label}</p>
                    {item.credit && <p className="mt-0.5 text-xs text-muted">{item.credit}</p>}
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Carousel lightbox */}
      {activeCollection && activeImage && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/70 p-4 animate-fade-in"
          role="dialog"
          aria-modal="true"
          aria-label={`${activeCollection.name} carousel`}
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) closeCarousel();
          }}
        >
          <div className="relative w-full max-w-5xl rounded-lg border border-line bg-paper shadow-2xl animate-fade-up">
            <div className="flex items-center justify-between gap-4 border-b border-line px-4 py-3 sm:px-5">
              <div>
                <p className="text-sm font-semibold text-ink">{activeCollection.name}</p>
                <p className="text-xs text-muted">{activeIndex + 1} / {activeCollection.images.length}</p>
              </div>
              <button
                type="button"
                onClick={closeCarousel}
                className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-line bg-paper text-ink hover:bg-sand"
                aria-label="Close carousel"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
                  <path d="M6 6l12 12" />
                  <path d="M18 6 6 18" />
                </svg>
              </button>
            </div>

            <div className="relative bg-sand">
              <div className="relative flex h-[62vh] min-h-[320px] items-center justify-center p-4 sm:h-[72vh] sm:p-6">
                {isVideo(activeImage.image) ? (
                  <video
                    key={`${activeCollection.name}-${activeIndex}`}
                    src={activeImage.image}
                    className="max-h-full w-auto max-w-full object-contain animate-fade-in"
                    controls
                    autoPlay
                    muted
                    loop
                    playsInline
                  />
                ) : isPdf(activeImage.image) ? (
                  <iframe
                    key={`${activeCollection.name}-${activeIndex}`}
                    src={activeImage.image}
                    title={activeImage.label}
                    className="h-full w-full rounded bg-paper animate-fade-in"
                  />
                ) : (
                  <img
                    key={`${activeCollection.name}-${activeIndex}`}
                    src={activeImage.image}
                    alt={activeImage.label}
                    className="max-h-full w-auto max-w-full object-contain animate-fade-in"
                  />
                )}
              </div>

              {activeCollection.images.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={showPrev}
                    className="absolute left-3 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-md border border-line bg-paper/95 text-ink shadow-sm transition-colors hover:bg-sand"
                    aria-label="Previous image"
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="m15 18-6-6 6-6" />
                    </svg>
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    className="absolute right-3 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-md border border-line bg-paper/95 text-ink shadow-sm transition-colors hover:bg-sand"
                    aria-label="Next image"
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="m9 18 6-6-6-6" />
                    </svg>
                  </button>
                </>
              )}
            </div>

            <div className="flex items-center justify-between gap-4 border-t border-line px-4 py-3 sm:px-5">
              <div className="min-w-0">
                {!/^\d+$/.test(activeImage.label.trim()) && (
                  <p className="truncate text-sm font-medium text-ink">{activeImage.label}</p>
                )}
                {activeImage.link && (
                  <a
                    href={activeImage.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-2 rounded-md bg-[#b4ff4f] px-3 py-2 text-xs font-semibold text-black transition-opacity hover:opacity-90"
                  >
                    Visit VGen
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M7 17 17 7" />
                      <path d="M7 7h10v10" />
                    </svg>
                  </a>
                )}
              </div>
              <p className="flex-shrink-0 text-xs text-muted">Use arrow keys to navigate</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
