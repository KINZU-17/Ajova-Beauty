import { Check } from "lucide-react";
import { LOOKS } from "../../data/gallery.js";

export function LookbookSection({ looks, onToggleLook }) {
  return (
    <section id="lookbook" className="ambient-pearl scroll-mt-24 py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-5">
        <p className="text-xs tracking-[0.18em] text-ink/60 uppercase">Lookbook</p>
        <h2 className="mt-3 font-display text-title">Bring a reference.</h2>
        <p className="mt-3 max-w-xl text-sm text-ink/75">
          Tap any look to attach it to your booking request — it automatically pairs the matching service and
          door.
        </p>
        <div className="nav-scroll mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-3">
          {LOOKS.map((look) => {
            const selected = looks.includes(look.id);
            return (
              <button
                key={look.id}
                type="button"
                aria-pressed={selected}
                onClick={() => onToggleLook(look.id)}
                className={`glass-card group w-64 shrink-0 snap-start overflow-hidden p-2 text-left ${
                  selected ? "border-amethyst ring-2 ring-amethyst" : ""
                }`}
              >
                <div className="relative overflow-hidden rounded-xl">
                  <img
                    src={look.image}
                    alt={look.alt}
                    loading="lazy"
                    className={`aspect-[4/5] w-full object-cover transition-transform duration-500 group-hover:scale-[1.04] ${look.imageClass || "object-center"}`}
                  />
                  {selected ? (
                    <span className="absolute top-2.5 right-2.5 inline-flex items-center gap-1 rounded-full bg-amethyst px-2.5 py-1 text-[10px] font-semibold tracking-wider text-ink uppercase shadow-sm">
                      <Check className="h-3 w-3" aria-hidden="true" />
                      Added
                    </span>
                  ) : null}
                </div>
                <span className="block px-2 pt-3 text-sm font-medium text-ink">{look.name}</span>
                <span className="block px-2 pt-0.5 pb-2 text-[11px] tracking-[0.12em] text-ink/60 uppercase">
                  {look.line}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
