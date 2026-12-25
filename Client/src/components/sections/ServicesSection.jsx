import { useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import { HOURS_LABEL } from "../../data/branches.js";
import { ServiceCard } from "../booking/ServiceCard.jsx";

export function ServicesSection({ branch, open, signature, house, picks, onToggleService, children }) {
  const [query, setQuery] = useState("");
  const [categoryId, setCategoryId] = useState("all");

  const allGroups = useMemo(() => [...signature, ...house], [signature, house]);
  const showFilters = allGroups.length > 1;
  const activeCategory =
    categoryId !== "all" && !allGroups.some((g) => g.id === categoryId) ? "all" : categoryId;
  const trimmed = query.trim().toLowerCase();

  function filterGroups(list) {
    return list
      .filter((group) => activeCategory === "all" || group.id === activeCategory)
      .map((group) => {
        if (!trimmed) return group;
        const groupMatches =
          group.title.toLowerCase().includes(trimmed) || group.kicker.toLowerCase().includes(trimmed);
        const matchingServices = group.services.filter(
          (service) =>
            service.name.toLowerCase().includes(trimmed) || service.detail.toLowerCase().includes(trimmed),
        );
        if (groupMatches && matchingServices.length === 0) return group;
        return { ...group, services: matchingServices };
      })
      .filter((group) => group.services.length > 0);
  }

  const visibleSignature = filterGroups(signature);
  const visibleHouse = filterGroups(house);
  const nothingFound = visibleSignature.length === 0 && visibleHouse.length === 0;

  return (
    <section id="services" className="ambient-light scroll-mt-24 py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-5">
        <p className="text-xs tracking-[0.18em] text-ink/60 uppercase">The service edit</p>
        <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-display text-title">{branch.name}</h2>
          <span className="glass-pill-light inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium text-ink/80">
            <span
              className={`h-2 w-2 rounded-full ${open === false ? "bg-ink/40" : "bg-emerald-500"}`}
              aria-hidden="true"
            />
            {open === null ? HOURS_LABEL : open ? "Open now · until 9.00 pm" : "Closed now · opens 8.30 am"} ·{" "}
            {branch.street}
          </span>
        </div>
        <p className="mt-3 max-w-xl text-sm text-ink/75">
          Tap a service to add it to your visit request. Prices and durations are confirmed directly on
          WhatsApp by {branch.name} ({branch.phone.display}).
        </p>

        {showFilters ? (
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
            <div
              className="nav-scroll flex gap-2 overflow-x-auto pb-1"
              role="tablist"
              aria-label="Filter services"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeCategory === "all"}
                onClick={() => setCategoryId("all")}
                className={`min-h-9 shrink-0 rounded-full px-4 text-xs font-medium transition-colors ${
                  activeCategory === "all"
                    ? "bg-ink text-pearl"
                    : "glass-pill-light text-ink/75 hover:border-amethyst hover:text-ink"
                }`}
              >
                All ({allGroups.length})
              </button>
              {allGroups.map((group) => {
                const active = activeCategory === group.id;
                return (
                  <button
                    key={group.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setCategoryId(group.id)}
                    className={`min-h-9 shrink-0 rounded-full px-4 text-xs font-medium transition-colors ${
                      active
                        ? "bg-ink text-pearl"
                        : "glass-pill-light text-ink/75 hover:border-amethyst hover:text-ink"
                    }`}
                  >
                    {group.title.split(" ")[0]}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full sm:w-64">
              <Search
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-ink/45"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search services..."
                aria-label="Search services"
                className="glass-pill-light min-h-10 w-full rounded-full pr-9 pl-10 text-xs text-ink placeholder:text-ink/50 focus:outline-2 focus:outline-amethyst"
              />
              {query ? (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                  className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded-full p-1 text-ink/50 hover:text-ink"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              ) : null}
            </div>
          </div>
        ) : null}

        {nothingFound ? (
          <div className="glass-card-static mt-8 p-8 text-center">
            <p className="text-sm text-ink/75">No services match &ldquo;{query}&rdquo;.</p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setCategoryId("all");
              }}
              className="mt-3 inline-flex min-h-9 items-center rounded-full bg-ink px-4 text-xs font-medium text-pearl"
            >
              Reset filter
            </button>
          </div>
        ) : null}

        {visibleSignature.length ? (
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {visibleSignature.map((group) => (
              <ServiceCard key={group.id} group={group} picks={picks} onToggle={onToggleService} />
            ))}
          </div>
        ) : null}

        {visibleHouse.length ? (
          <div className={visibleSignature.length ? "mt-12" : "mt-8"}>
            {visibleSignature.length ? <h3 className="font-display text-3xl">Also at this door</h3> : null}
            <div className={`grid gap-5 md:grid-cols-2 ${visibleSignature.length ? "mt-5" : ""}`}>
              {visibleHouse.map((group) => (
                <ServiceCard key={group.id} group={group} picks={picks} onToggle={onToggleService} />
              ))}
            </div>
          </div>
        ) : null}

        {children}
      </div>
    </section>
  );
}
