import { Check, Plus } from "lucide-react";
import { formatDuration, formatPrice } from "../../utils/format.js";

export function ServiceCard({ group, picks, onToggle }) {
  return (
    <article className="glass-card overflow-hidden p-2">
      <div className="overflow-hidden rounded-xl">
        <img
          src={group.image}
          alt={group.imageAlt || ""}
          className={`aspect-[16/10] w-full object-cover transition-transform duration-500 hover:scale-[1.03] ${group.imageClass || "object-center"}`}
          loading="lazy"
        />
      </div>
      <div className="px-3 pt-4 pb-3 sm:px-4">
        <p className="text-[11px] tracking-[0.16em] text-ink/55 uppercase">{group.kicker}</p>
        <h3 className="mt-1 font-display text-3xl text-ink">{group.title}</h3>
        <p className="mt-1.5 text-sm text-ink/75">{group.lede}</p>
        <ul className="mt-4 grid gap-2.5">
          {group.services.map((service) => {
            const selected = picks.includes(service.id);
            const priceLabel = formatPrice(service.price);
            const durationLabel = formatDuration(service.duration);
            return (
              <li key={service.id}>
                <button
                  type="button"
                  aria-pressed={selected}
                  onClick={() => onToggle(service.id)}
                  className="glass-service-btn flex min-h-11 w-full items-start justify-between gap-3 px-3.5 py-3 text-left text-ink"
                >
                  <span>
                    <span className="block text-sm font-medium">{service.name}</span>
                    <span className={`mt-0.5 block text-xs ${selected ? "text-ink/80" : "text-ink/65"}`}>
                      {service.detail}
                    </span>
                    {priceLabel || durationLabel ? (
                      <span className="mt-1 block text-[11px] font-medium text-ink/80">
                        {[priceLabel, durationLabel].filter(Boolean).join(" · ")}
                      </span>
                    ) : null}
                  </span>
                  <span className="mt-0.5 inline-flex shrink-0 items-center gap-1 rounded-full bg-ink/8 px-2.5 py-1 text-[10px] font-semibold tracking-[0.12em] uppercase">
                    {selected ? (
                      <>
                        <Check className="h-3 w-3" aria-hidden="true" />
                        Added
                      </>
                    ) : (
                      <>
                        <Plus className="h-3 w-3" aria-hidden="true" />
                        Add
                      </>
                    )}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </article>
  );
}
