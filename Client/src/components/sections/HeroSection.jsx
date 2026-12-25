import { Clock, MapPin, MessageCircle, Phone } from "lucide-react";
import { BRANCHES, HOURS_LABEL, MWANANCHI_PHONE, STUDIO_PHONE } from "../../data/branches.js";

export function HeroSection({ branch, branchId, open, onSelectBranch }) {
  return (
    <section id="top" className="ambient-dark text-pearl">
      <div className="mx-auto grid max-w-6xl items-end gap-10 px-5 py-12 md:grid-cols-2 md:py-16">
        <div>
          <span className="glass-pill-dark inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[11px] tracking-[0.18em] text-amethyst-bright uppercase">
            <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
            Three doors · Syokimau
          </span>
          <h1 className="mt-5 font-display text-hero text-pearl">
            Beauty meets
            <br />
            <span className="text-amethyst-bright italic">self-expression.</span>
          </h1>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-pearl/80 sm:text-base">
            A barber and a salon on Mwananchi Road. A full studio on Katani Road — nails, lashes, skin,
            tattoos, piercings, locs, hair and clean cuts.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#services"
              className="inline-flex min-h-11 items-center rounded-full bg-pearl px-6 text-sm font-medium text-ink transition-transform hover:-translate-y-0.5 hover:bg-white"
            >
              Explore services
            </a>
            <a
              href="#book"
              className="glass-pill-dark inline-flex min-h-11 items-center gap-2 rounded-full px-6 text-sm text-pearl transition-colors hover:border-amethyst/70 hover:text-amethyst-bright"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Book on WhatsApp
            </a>
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-pearl/70">
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-amethyst" aria-hidden="true" />
              {open === null ? HOURS_LABEL : open ? "Open now · until 9.00 pm" : "Closed now · opens 8.30 am"}
            </span>
            <a
              href={`tel:${MWANANCHI_PHONE.tel}`}
              className="inline-flex items-center gap-1.5 hover:text-amethyst-bright"
            >
              <Phone className="h-3.5 w-3.5 text-amethyst" aria-hidden="true" />
              Barber & Salon: {MWANANCHI_PHONE.display}
            </a>
            <a
              href={`tel:${STUDIO_PHONE.tel}`}
              className="inline-flex items-center gap-1.5 hover:text-amethyst-bright"
            >
              <Phone className="h-3.5 w-3.5 text-amethyst" aria-hidden="true" />
              Studio: {STUDIO_PHONE.display}
            </a>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3.5">
          <figure className="overflow-hidden rounded-2xl border border-white/15 bg-white/5 p-1.5 backdrop-blur-md">
            <img
              src="/media/nails.jpg"
              alt="Lilac and purple almond nails with gold detail"
              className="aspect-[4/5] w-full rounded-xl object-cover"
              fetchPriority="high"
            />
            <figcaption className="px-1.5 pt-2.5 pb-1 text-[11px] tracking-[0.16em] text-amethyst-bright uppercase">
              beauty in every detail
            </figcaption>
          </figure>
          <figure className="mt-8 overflow-hidden rounded-2xl border border-white/15 bg-white/5 p-1.5 backdrop-blur-md">
            <img
              src="/media/barber.jpg"
              alt="Clean realistic skin fade haircut with crisp hairline lineup"
              className="aspect-[4/5] w-full rounded-xl object-cover object-top"
              fetchPriority="high"
            />
            <figcaption className="px-1.5 pt-2.5 pb-1 text-[11px] tracking-[0.16em] text-amethyst-bright uppercase">
              confidence in every cut
            </figcaption>
          </figure>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-5 pb-16">
        <div className="mb-4 flex items-center justify-between gap-3">
          <p className="text-xs tracking-[0.18em] text-pearl/65 uppercase">Choose your door</p>
          <p className="hidden text-xs text-pearl/55 sm:block">
            Selecting a door filters the menu & booking line
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {BRANCHES.map((item) => {
            const selected = item.id === branchId;
            return (
              <article
                key={item.id}
                onMouseMove={(event) => {
                  const rect = event.currentTarget.getBoundingClientRect();
                  const x = (event.clientX - rect.left) / rect.width - 0.5;
                  const y = (event.clientY - rect.top) / rect.height - 0.5;
                  event.currentTarget.style.setProperty("--door-tilt-x", `${y * -3}deg`);
                  event.currentTarget.style.setProperty("--door-tilt-y", `${x * 4}deg`);
                }}
                onMouseLeaveCapture={(event) => {
                  event.currentTarget.style.setProperty("--door-tilt-x", "0deg");
                  event.currentTarget.style.setProperty("--door-tilt-y", "0deg");
                }}
                className={`glass-door-card door-arch group relative min-h-[26rem] overflow-hidden border ${
                  selected
                    ? "border-amethyst-bright shadow-[0_0_0_2px_oklch(80%_0.095_305/75%),0_20px_50px_oklch(40%_0.14_306/35%)]"
                    : "border-white/20 hover:border-amethyst/60"
                } ${selected ? "is-selected" : ""}`}
              >
                <button
                  type="button"
                  aria-pressed={selected}
                  onClick={() => onSelectBranch(item.id)}
                  className="glass-door-button absolute inset-0 flex w-full flex-col justify-end overflow-hidden text-left"
                >
                  <img
                    src={item.image}
                    alt={item.imageAlt}
                    className={`absolute inset-0 h-full w-full object-cover ${item.imageClass || "object-center"}`}
                  />
                  <span className="glass-door-leaf" aria-hidden="true">
                    <span className="glass-door-mark">A</span>
                    <span className="glass-door-handle" />
                  </span>
                  <span className="glass-door-panel relative z-[1] w-full px-5 pt-5 pb-5">
                    <span className="block font-display text-3xl text-pearl">{item.name}</span>
                    <span className="mt-0.5 block text-sm text-pearl/85">{item.kind}</span>
                    {selected ? (
                      <span className="glass-door-selected mt-3 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[10px] tracking-[0.14em] uppercase">
                        Selected
                      </span>
                    ) : null}
                    <span className="mt-2 flex items-center justify-between gap-2 text-[11px] tracking-[0.14em] text-amethyst-bright uppercase">
                      <span>{item.street}</span>
                      <span className="text-pearl/75">{item.phone.display}</span>
                    </span>
                  </span>
                </button>
                {selected ? (
                  <a
                    href="#services"
                    onClick={() => document.getElementById("services")?.scrollIntoView({ behavior: "smooth" })}
                    className="glass-door-action absolute right-5 bottom-5 left-5 z-[5] inline-flex justify-center rounded-full px-4 py-2 text-xs font-medium"
                  >
                    Explore {item.name.replace("Ajova ", "")} services
                  </a>
                ) : null}
              </article>
            );
          })}
        </div>
        <p className="mt-5 max-w-2xl text-sm text-pearl/75">{branch.note}</p>
      </div>
    </section>
  );
}
