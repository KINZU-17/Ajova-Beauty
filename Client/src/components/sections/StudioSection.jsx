import { PlusIcon, Sparkles } from "lucide-react";
import { STUDIO_PHONE } from "../../data/branches.js";

export function StudioSection({ onAddTrio }) {
  return (
    <section className="ambient-dark text-pearl">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 md:grid-cols-2 md:py-24">
        <div className="overflow-hidden rounded-3xl border border-white/15 bg-white/5 p-2 backdrop-blur-md">
          <img
            src="/media/skin.jpg"
            alt="Woman with closed eyes, hand resting at her neck"
            className="max-h-[34rem] w-full rounded-2xl object-cover"
            loading="lazy"
          />
        </div>
        <div>
          <p className="text-xs tracking-[0.18em] text-amethyst-bright uppercase">The studio · Katani Rd</p>
          <h2 className="mt-3 font-display text-title text-pearl">The art of feeling like you.</h2>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-pearl/80 sm:text-base">
            Bring the nail set you’ve been saving, a tattoo idea you’re ready to talk through, or simply a
            little unhurried time for yourself.
          </p>
          <div className="glass-card-dark mt-8 p-6">
            <p className="text-[11px] tracking-[0.18em] text-amethyst-bright uppercase">The Ajova trio</p>
            <p className="mt-2 font-display text-3xl text-pearl">Mani, pedi & lash refill.</p>
            <p className="mt-2 text-sm text-pearl/75">
              Available at Ajova Studio, Katani Rd. Call{" "}
              <a
                href={`tel:${STUDIO_PHONE.tel}`}
                className="underline underline-offset-4 hover:text-amethyst-bright"
              >
                {STUDIO_PHONE.display}
              </a>{" "}
              for package pricing.
            </p>
            <button
              type="button"
              onClick={onAddTrio}
              className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-full bg-amethyst px-5 text-sm font-medium text-ink transition-all hover:-translate-y-0.5 hover:bg-amethyst-bright"
            >
              <PlusIcon className="h-4 w-4" aria-hidden="true" />
              Add the trio to my visit
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
