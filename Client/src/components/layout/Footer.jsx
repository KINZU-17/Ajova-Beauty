import { ArrowUpRight, MessageCircle } from "lucide-react";
import { HOURS_LABEL, MWANANCHI_PHONE, STUDIO_PHONE } from "../../data/branches.js";
import { SOCIALS } from "../../data/content.js";

export function Footer({ traySeen }) {
  return (
    <footer className={`ambient-dark text-pearl ${traySeen ? "pb-12" : "pb-28"}`}>
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 md:grid-cols-3">
        <div>
          <p className="font-display text-5xl text-pearl">Ajova</p>
          <p className="mt-2 text-sm text-pearl/70">Beauty, in every detail.</p>
          {SOCIALS.length ? (
            <div className="mt-4 flex flex-wrap gap-3 text-xs">
              {SOCIALS.map((social) => (
                <a
                  key={social.id}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-full border border-white/15 px-3 py-1.5 text-pearl/80 hover:border-amethyst/60 hover:text-amethyst-bright"
                >
                  {social.label}
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </a>
              ))}
            </div>
          ) : null}
        </div>
        <div className="text-sm">
          <p className="text-[11px] tracking-[0.18em] text-amethyst-bright uppercase">Visit</p>
          <p className="mt-3 text-pearl/85">Ajova Barber · Mwananchi Rd</p>
          <p className="text-pearl/85">Ajova Salon · Mwananchi Rd</p>
          <p className="text-pearl/85">Ajova Studio · Katani Rd</p>
          <p className="mt-2 text-pearl/65">{HOURS_LABEL}</p>
        </div>
        <div className="text-sm">
          <p className="text-[11px] tracking-[0.18em] text-amethyst-bright uppercase">Book & call</p>
          <a
            className="mt-3 block text-pearl/85 underline-offset-4 hover:text-amethyst-bright hover:underline"
            href={`tel:${MWANANCHI_PHONE.tel}`}
          >
            Barber & Salon: {MWANANCHI_PHONE.display}
          </a>
          <a
            className="mt-1.5 block text-pearl/85 underline-offset-4 hover:text-amethyst-bright hover:underline"
            href={`tel:${STUDIO_PHONE.tel}`}
          >
            Studio: {STUDIO_PHONE.display}
          </a>
          <a
            className="mt-3 inline-flex items-center gap-1.5 text-amethyst-bright hover:underline"
            href="#book"
          >
            <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
            Request on WhatsApp
          </a>
        </div>
      </div>
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 border-t border-white/10 px-5 pt-5 text-xs text-pearl/45">
        <span>© {new Date().getFullYear()} Ajova Beauty Studio · Syokimau, Kenya</span>
        <a href="#admin" className="hover:text-pearl/80">
          Staff admin
        </a>
      </div>
    </footer>
  );
}
