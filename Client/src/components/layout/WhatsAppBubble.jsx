import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, MessageCircle, X } from "lucide-react";
import { MWANANCHI_PHONE, STUDIO_PHONE } from "../../data/branches.js";
import { whatsappUrl } from "../../utils/links.js";

export function WhatsAppBubble({ branch, open, traySeen, hasPicks, waHref }) {
  const [expanded, setExpanded] = useState(false);
  const wrapRef = useRef(null);

  useEffect(() => {
    if (!expanded) return undefined;
    function onKeyDown(event) {
      if (event.key === "Escape") setExpanded(false);
    }
    function onClickOutside(event) {
      if (wrapRef.current && !wrapRef.current.contains(event.target)) {
        setExpanded(false);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("mousedown", onClickOutside);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("mousedown", onClickOutside);
    };
  }, [expanded]);

  const mwananchiHref = whatsappUrl(
    MWANANCHI_PHONE,
    "Hello Ajova Barber & Salon (Mwananchi Rd), I'd like to ask about an appointment.",
  );
  const studioHref = whatsappUrl(
    STUDIO_PHONE,
    "Hello Ajova Studio (Katani Rd), I'd like to ask about a service or booking.",
  );

  return (
    <div
      ref={wrapRef}
      className={`fixed right-4 z-40 flex flex-col items-end gap-3 transition-[bottom] duration-200 sm:right-6 ${
        traySeen ? "bottom-5 sm:bottom-6" : "bottom-20 sm:bottom-24"
      }`}
    >
      {expanded ? (
        <div
          id="whatsapp-menu"
          role="dialog"
          aria-label="Chat with Ajova on WhatsApp"
          className="glass-card-dark w-[min(90vw,20rem)] p-4 text-pearl shadow-2xl"
        >
          <div className="flex items-start justify-between gap-3 border-b border-white/10 pb-3">
            <div>
              <p className="text-[10px] tracking-[0.18em] text-amethyst-bright uppercase">
                WhatsApp Concierge
              </p>
              <p className="mt-0.5 font-display text-2xl leading-tight text-pearl">Chat with Ajova</p>
              <p className="mt-0.5 text-[11px] text-pearl/65">
                {open === false
                  ? "Closed now · replies from 8.30 am"
                  : "Usually replies quickly · 8.30 am – 9.00 pm"}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setExpanded(false)}
              aria-label="Close WhatsApp menu"
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/15 text-pearl/75 hover:border-white/40 hover:text-pearl"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-3 grid gap-2">
            {hasPicks ? (
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setExpanded(false)}
                className="flex items-center justify-between gap-3 rounded-xl bg-amethyst px-3.5 py-2.5 text-left text-ink transition-colors hover:bg-amethyst-bright"
              >
                <span className="min-w-0">
                  <span className="block truncate text-xs font-semibold">Send current booking draft</span>
                  <span className="block truncate text-[11px] text-ink/80">
                    {branch.name} · {branch.phone.display}
                  </span>
                </span>
                <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            ) : null}

            <a
              href={mwananchiHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setExpanded(false)}
              className="flex items-center justify-between gap-3 rounded-xl border border-white/15 bg-white/[0.06] px-3.5 py-2.5 text-left transition-colors hover:border-amethyst/60 hover:bg-white/[0.12]"
            >
              <span className="min-w-0">
                <span className="block text-xs font-medium text-pearl">Barber & Salon · Mwananchi Rd</span>
                <span className="block text-[11px] text-pearl/65">{MWANANCHI_PHONE.display}</span>
              </span>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-amethyst-bright" aria-hidden="true" />
            </a>

            <a
              href={studioHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setExpanded(false)}
              className="flex items-center justify-between gap-3 rounded-xl border border-white/15 bg-white/[0.06] px-3.5 py-2.5 text-left transition-colors hover:border-amethyst/60 hover:bg-white/[0.12]"
            >
              <span className="min-w-0">
                <span className="block text-xs font-medium text-pearl">Studio · Katani Rd</span>
                <span className="block text-[11px] text-pearl/65">{STUDIO_PHONE.display}</span>
              </span>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-amethyst-bright" aria-hidden="true" />
            </a>
          </div>
        </div>
      ) : null}

      <button
        type="button"
        aria-expanded={expanded}
        aria-controls="whatsapp-menu"
        aria-label={expanded ? "Close WhatsApp chat menu" : "Open WhatsApp chat menu"}
        onClick={() => setExpanded((value) => !value)}
        className="group relative inline-flex h-14 w-14 items-center justify-center rounded-full border border-emerald-300/45 bg-emerald-600 text-white shadow-[0_12px_32px_rgba(5,150,105,0.42),inset_0_1px_0_rgba(255,255,255,0.35)] backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-emerald-500 hover:shadow-[0_16px_38px_rgba(16,185,129,0.5)]"
      >
        {open !== false && !expanded ? (
          <span
            aria-hidden="true"
            className="absolute -top-0.5 -right-0.5 flex h-3.5 w-3.5 items-center justify-center"
          >
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-300 opacity-75" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full border border-ink bg-emerald-200" />
          </span>
        ) : null}
        {expanded ? (
          <X className="h-6 w-6" aria-hidden="true" />
        ) : (
          <MessageCircle className="h-6 w-6 fill-current" aria-hidden="true" />
        )}
      </button>
    </div>
  );
}
