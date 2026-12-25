import { GALLERY, GALLERY_CATEGORIES } from "../../data/gallery.js";

export function GallerySection({ filter, items, onFilterChange, onOpenPhoto }) {
  return (
    <section id="gallery" className="ambient-pearl scroll-mt-24 py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-5">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs tracking-[0.18em] text-ink/60 uppercase">The edit</p>
            <h2 className="mt-3 font-display text-title">Gallery</h2>
            <p className="mt-2 max-w-xl text-sm text-ink/75">
              Photos only — tap any look to view it full size.
            </p>
          </div>
          <div
            className="nav-scroll flex gap-2 overflow-x-auto pb-1"
            role="tablist"
            aria-label="Filter gallery"
          >
            {GALLERY_CATEGORIES.map((category) => {
              const active = filter === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onFilterChange(category)}
                  className={`min-h-9 shrink-0 rounded-full px-4 text-xs font-medium tracking-wide transition-colors ${
                    active
                      ? "bg-ink text-pearl"
                      : "glass-pill-light text-ink/75 hover:border-amethyst hover:text-ink"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-3.5 md:grid-cols-3 md:gap-4 lg:grid-cols-4">
          {items.map((item) => {
            const fullIndex = GALLERY.findIndex((entry) => entry.src === item.src);
            return (
              <button
                key={item.src}
                type="button"
                aria-label={`Open ${item.caption}`}
                className="gallery-photo group relative aspect-[4/5] overflow-hidden bg-ink"
                onClick={() => onOpenPhoto(fullIndex >= 0 ? fullIndex : 0)}
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.05] ${item.imageClass || "object-center"}`}
                />
                <span className="glass-door-panel absolute inset-x-0 bottom-0 translate-y-full px-3.5 py-2.5 text-left transition-transform duration-300 group-hover:translate-y-0 group-focus-visible:translate-y-0">
                  <span className="block text-xs font-medium text-pearl">{item.caption}</span>
                  <span className="block text-[10px] tracking-[0.14em] text-amethyst-bright uppercase">
                    {item.category}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
