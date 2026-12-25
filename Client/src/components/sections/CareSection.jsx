import { ChevronDown } from "lucide-react";
import { CARE } from "../../data/content.js";

export function CareSection({ careOpen, onToggleCare }) {
  return (
    <section id="care" className="ambient-light scroll-mt-24 py-16 md:py-24">
      <div className="mx-auto max-w-4xl px-5">
        <p className="text-xs tracking-[0.18em] text-ink/60 uppercase">After the appointment</p>
        <h2 className="mt-3 font-display text-title">Care continues at home.</h2>
        <div className="mt-8 grid gap-3">
          {CARE.map((item) => {
            const expanded = careOpen === item.title;
            return (
              <div key={item.title} className="glass-card-static overflow-hidden px-5 py-1">
                <button
                  type="button"
                  aria-expanded={expanded}
                  className="flex min-h-14 w-full items-center justify-between gap-4 text-left text-base font-medium text-ink"
                  onClick={() => onToggleCare(expanded ? "" : item.title)}
                >
                  <span>{item.title}</span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-ink/55 transition-transform duration-200 ${expanded ? "rotate-180 text-ink" : ""}`}
                    aria-hidden="true"
                  />
                </button>
                {expanded ? (
                  <p className="max-w-2xl pb-5 text-sm leading-relaxed text-ink/78">{item.body}</p>
                ) : null}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
