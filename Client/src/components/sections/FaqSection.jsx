import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { FAQS } from "../../data/content.js";

export function FaqSection() {
  const [openQuestion, setOpenQuestion] = useState(FAQS[0]?.q || "");

  return (
    <section id="faq" className="ambient-pearl scroll-mt-24 py-16 md:py-24">
      <div className="mx-auto max-w-4xl px-5">
        <p className="text-xs tracking-[0.18em] text-ink/60 uppercase">Good to know</p>
        <h2 className="mt-3 font-display text-title">Questions & policies.</h2>
        <div className="mt-8 grid gap-3">
          {FAQS.map((item) => {
            const expanded = openQuestion === item.q;
            return (
              <div key={item.q} className="glass-card-static overflow-hidden px-5 py-1">
                <button
                  type="button"
                  aria-expanded={expanded}
                  className="flex min-h-14 w-full items-center justify-between gap-4 text-left text-base font-medium text-ink"
                  onClick={() => setOpenQuestion(expanded ? "" : item.q)}
                >
                  <span>{item.q}</span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-ink/55 transition-transform duration-200 ${expanded ? "rotate-180 text-ink" : ""}`}
                    aria-hidden="true"
                  />
                </button>
                {expanded ? (
                  <p className="max-w-2xl pb-5 text-sm leading-relaxed text-ink/78">{item.a}</p>
                ) : null}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
