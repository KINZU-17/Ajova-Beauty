import { Calendar, Check, Copy, MessageCircle, Phone, Send, X } from "lucide-react";
import { TIMES, addDaysIso, upcomingWeekendIso } from "../../utils/date.js";

export function BookingCard({
  trayRef,
  branch,
  picks,
  selectedServices,
  selectedLooks,
  summary,
  name,
  artist,
  note,
  date,
  time,
  clock,
  error,
  copied,
  waHref,
  liveBooking,
  onNameChange,
  onArtistChange,
  onNoteChange,
  onDateChange,
  onTimeChange,
  onToggleService,
  onWhatsAppClick,
  onCopyMessage,
  onSubmitLiveBooking,
}) {
  const todayIso = clock?.iso || "";
  const tomorrowIso = todayIso ? addDaysIso(todayIso, 1) : "";
  const weekendIso = todayIso ? upcomingWeekendIso(todayIso) : "";
  const quickDates = todayIso
    ? [
        { label: "Today", value: todayIso },
        { label: "Tomorrow", value: tomorrowIso },
        ...(weekendIso !== todayIso && weekendIso !== tomorrowIso
          ? [{ label: "This weekend", value: weekendIso }]
          : []),
      ]
    : [];

  return (
    <div id="book" ref={trayRef} className="ambient-dark mt-14 scroll-mt-24 rounded-3xl p-4 sm:p-6 md:p-8">
      <div className="glass-card-dark p-5 text-pearl sm:p-7 md:p-9">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-[11px] tracking-[0.18em] text-amethyst-bright uppercase">
              WhatsApp booking request
            </p>
            <h3 className="mt-2 font-display text-4xl sm:text-5xl">Your visit</h3>
            <p className="mt-2 max-w-xl text-sm text-pearl/75">
              {branch.name} · {branch.street}. This sends a request to{" "}
              <span className="font-medium text-pearl">{branch.phone.display}</span> — Ajova confirms
              availability before your slot is held.
            </p>
          </div>
          <a
            href={`tel:${branch.phone.tel}`}
            className="glass-pill-dark inline-flex min-h-10 items-center gap-2 rounded-full px-4 text-xs font-medium text-pearl transition-colors hover:border-amethyst/70 hover:text-amethyst-bright"
          >
            <Phone className="h-3.5 w-3.5 text-amethyst-bright" aria-hidden="true" />
            {branch.phone.display}
          </a>
        </div>

        <div
          className="mt-5 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm"
          aria-live="polite"
        >
          {selectedServices.length ? (
            <p className="text-pearl">
              <span className="font-medium">
                {selectedServices.map((service) => service.name).join(", ")}
              </span>
              {selectedLooks.length ? (
                <span className="text-pearl/70">
                  {" "}
                  · Reference: {selectedLooks.map((look) => look.name).join(", ")}
                </span>
              ) : null}
              {summary.totalPrice || summary.totalDuration ? (
                <span className="ml-2 text-amethyst-bright">
                  ({[summary.totalPrice, summary.totalDuration].filter(Boolean).join(" · ")})
                </span>
              ) : null}
            </p>
          ) : (
            <p className="text-pearl/65">No services selected yet — pick one or more cards above.</p>
          )}
        </div>

        {picks.length ? (
          <ul className="mt-3.5 flex flex-wrap gap-2">
            {selectedServices.map((service) => (
              <li key={service.id}>
                <button
                  type="button"
                  onClick={() => onToggleService(service.id)}
                  className="glass-pill-dark inline-flex min-h-9 items-center gap-1.5 rounded-full border-amethyst/50 px-3.5 text-xs font-medium text-pearl transition-colors hover:bg-amethyst/20"
                >
                  <span>{service.name}</span>
                  <X className="h-3 w-3 text-amethyst-bright" aria-hidden="true" />
                </button>
              </li>
            ))}
          </ul>
        ) : null}

        {quickDates.length ? (
          <div className="mt-5 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-[11px] tracking-[0.14em] text-pearl/60 uppercase">
              <Calendar className="h-3.5 w-3.5 text-amethyst-bright" aria-hidden="true" />
              Quick date:
            </span>
            {quickDates.map((chip) => {
              const active = date === chip.value;
              return (
                <button
                  key={chip.label}
                  type="button"
                  onClick={() => onDateChange(chip.value)}
                  className={`min-h-8 rounded-full border px-3 text-xs transition-colors ${
                    active
                      ? "border-amethyst-bright bg-amethyst font-medium text-ink"
                      : "border-white/20 bg-white/[0.06] text-pearl/85 hover:border-amethyst/60"
                  }`}
                >
                  {chip.label}
                </button>
              );
            })}
          </div>
        ) : null}

        <div className="mt-5 grid gap-4 md:grid-cols-3">
          <label className="block text-[11px] tracking-[0.16em] text-pearl/75 uppercase">
            Your name
            <input
              className="field mt-2"
              value={name}
              placeholder="e.g. Wanjiku"
              autoComplete="name"
              onChange={(event) => onNameChange(event.target.value)}
            />
          </label>
          <label className="block text-[11px] tracking-[0.16em] text-pearl/75 uppercase">
            Preferred date
            <input
              className="field mt-2"
              type="date"
              value={date}
              min={clock?.iso}
              onChange={(event) => onDateChange(event.target.value)}
            />
          </label>
          <label className="block text-[11px] tracking-[0.16em] text-pearl/75 uppercase">
            Preferred time
            <select
              className="field mt-2"
              value={time}
              onChange={(event) => onTimeChange(event.target.value)}
            >
              {TIMES.map((slot) => {
                const past = Boolean(clock && date === clock.iso && slot.value <= clock.hm);
                const booked = Boolean(liveBooking?.bookedTimes?.includes(slot.value));
                return (
                  <option key={slot.value} value={slot.value} disabled={past || booked}>
                    {slot.label}
                    {booked ? " (Booked)" : ""}
                  </option>
                );
              })}
            </select>
          </label>
        </div>

        <div className="mt-4 grid gap-4 md:grid-cols-[1fr_1.4fr]">
          <label className="block text-[11px] tracking-[0.16em] text-pearl/75 uppercase">
            Preferred artist (optional)
            <input
              className="field mt-2"
              value={artist}
              placeholder="Any available barber or stylist"
              onChange={(event) => onArtistChange(event.target.value)}
            />
          </label>
          <label className="block text-[11px] tracking-[0.16em] text-pearl/75 uppercase">
            Note (optional)
            <input
              className="field mt-2"
              value={note}
              placeholder="Occasion, fade height, inspiration, or a question"
              onChange={(event) => onNoteChange(event.target.value)}
            />
          </label>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <a
            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-amethyst px-6 text-sm font-medium text-ink transition-all hover:-translate-y-0.5 hover:bg-amethyst-bright"
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onWhatsAppClick}
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            Send on WhatsApp
          </a>
          {liveBooking?.enabled ? (
            <button
              type="button"
              disabled={liveBooking.submitting}
              onClick={onSubmitLiveBooking}
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-amethyst/60 bg-white/10 px-5 text-sm font-medium text-pearl transition-colors hover:bg-amethyst/25 disabled:opacity-60"
            >
              <Send className="h-4 w-4 text-amethyst-bright" aria-hidden="true" />
              {liveBooking.submitting ? "Saving..." : "Reserve slot online"}
            </button>
          ) : null}
          <a
            className="glass-pill-dark inline-flex min-h-11 items-center gap-2 rounded-full px-5 text-sm text-pearl transition-colors hover:border-amethyst/70"
            href={`tel:${branch.phone.tel}`}
          >
            <Phone className="h-4 w-4 text-amethyst-bright" aria-hidden="true" />
            Call {branch.phone.display}
          </a>
          <button
            type="button"
            onClick={onCopyMessage}
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/15 px-4 text-xs font-medium tracking-wider text-pearl/80 uppercase transition-colors hover:border-white/35 hover:text-pearl"
          >
            {copied ? (
              <Check className="h-3.5 w-3.5 text-amethyst-bright" aria-hidden="true" />
            ) : (
              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            {copied ? "Copied" : "Copy message"}
          </button>
        </div>

        {liveBooking?.confirmation ? (
          <div className="mt-4 rounded-2xl border border-emerald-400/40 bg-emerald-500/15 px-4 py-3 text-sm text-emerald-100">
            Slot requested! Reference <strong>{liveBooking.confirmation.ref}</strong> saved for{" "}
            {liveBooking.confirmation.date} at {liveBooking.confirmation.time}. Send on WhatsApp above for
            instant confirmation.
          </div>
        ) : null}

        <p id="err" role="alert" className="mt-3 min-h-5 text-sm text-amethyst-bright">
          {error}
        </p>
      </div>
    </div>
  );
}
