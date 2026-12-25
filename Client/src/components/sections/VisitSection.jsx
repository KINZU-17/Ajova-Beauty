import { ArrowUpRight, Clock, MapPin, Phone } from "lucide-react";
import { BRANCHES, HOURS_LABEL } from "../../data/branches.js";
import { directionsUrl, mapEmbedUrl } from "../../utils/links.js";

export function VisitSection({ branch, branchId, onSelectBranch }) {
  return (
    <section id="visit" className="ambient-light scroll-mt-24 py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-5">
        <p className="text-xs tracking-[0.18em] text-ink/60 uppercase">Visit Ajova</p>
        <h2 className="mt-3 font-display text-title">Find your door.</h2>
        <p className="mt-3 max-w-xl text-sm text-ink/75">
          Directions open Google Maps straight to the pin. Already nearby? Give the branch a quick call and
          we’ll walk you in.
        </p>
        <div className="mt-8 grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="grid gap-4">
            {BRANCHES.map((item) => {
              const selected = item.id === branchId;
              return (
                <div
                  key={item.id}
                  className={`glass-card flex flex-wrap items-center justify-between gap-4 p-5 ${
                    selected ? "border-amethyst ring-1 ring-amethyst/60" : ""
                  }`}
                >
                  <div>
                    <h3 className="font-display text-3xl text-ink">{item.name}</h3>
                    <p className="mt-1 flex items-center gap-1.5 text-sm text-ink/75">
                      <MapPin className="h-3.5 w-3.5 shrink-0 text-ink/50" aria-hidden="true" />
                      {item.kind} · {item.street}
                    </p>
                    <p className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-ink/65">
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3 w-3" aria-hidden="true" />
                        {HOURS_LABEL}
                      </span>
                      <a
                        href={`tel:${item.phone.tel}`}
                        className="inline-flex items-center gap-1 font-medium text-ink hover:underline"
                      >
                        <Phone className="h-3 w-3" aria-hidden="true" />
                        {item.phone.display}
                      </a>
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      aria-pressed={selected}
                      onClick={() => onSelectBranch(item.id)}
                      className={`inline-flex min-h-10 items-center rounded-full border px-4 text-xs font-medium tracking-wide transition-colors ${
                        selected
                          ? "border-amethyst bg-amethyst text-ink"
                          : "border-ink/20 bg-white/50 text-ink hover:border-ink/50"
                      }`}
                    >
                      {selected ? "Showing menu" : "Show menu"}
                    </button>
                    <a
                      className="inline-flex min-h-10 items-center gap-1 rounded-full bg-ink px-4 text-xs font-medium text-pearl transition-colors hover:bg-ink-soft"
                      href={directionsUrl(item.map)}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Directions
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="glass-card-static overflow-hidden p-2">
            <iframe
              title={`Map of ${branch.street}`}
              src={mapEmbedUrl(branch.map)}
              className="h-80 w-full rounded-xl border-0 lg:h-[calc(100%-3.5rem)] lg:min-h-80"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <div className="flex items-center justify-between gap-3 px-2 pt-3 pb-1 text-xs">
              <span className="font-medium text-ink">
                {branch.name} · {branch.street}
              </span>
              <a
                href={branch.mapLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-ink/70 underline-offset-4 hover:text-ink hover:underline"
              >
                Open in Google Maps
                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
