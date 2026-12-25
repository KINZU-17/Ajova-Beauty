import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Check } from "lucide-react";
import { BRANCHES, BRANCH_BY_ID } from "../data/branches.js";
import { groupsFor } from "../data/services.js";
import { TIMES } from "../utils/date.js";
import { useBookingDraft } from "../hooks/useBookingDraft.js";
import { createBooking } from "../services/api.js";

const STEPS = ["Branch", "Services", "Time", "Details"];

export function BookingPage() {
  const draft = useBookingDraft();
  const [step, setStep] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [confirmation, setConfirmation] = useState(null);
  const groups = useMemo(() => groupsFor(draft.branchId), [draft.branchId]);
  const selected = groups.flatMap((group) => group.services).filter((service) => draft.picks.includes(service.id));

  function toggleService(id) {
    draft.setPicks((current) => (current.includes(id) ? current.filter((item) => item !== id) : [...current, id]));
  }

  function canContinue() {
    if (step === 1) return selected.length > 0;
    if (step === 2) return Boolean(draft.date && draft.time);
    if (step === 3) return Boolean(draft.name.trim());
    return true;
  }

  async function submit() {
    setError("");
    if (!draft.name.trim()) {
      setError("Please add your name.");
      return;
    }
    setSubmitting(true);
    try {
      const result = await createBooking({
        branchId: draft.branchId,
        serviceIds: draft.picks,
        lookIds: draft.looks,
        name: draft.name,
        phone: "",
        artist: draft.artist,
        note: draft.note,
        date: draft.date,
        time: draft.time,
      });
      setConfirmation(result.booking || result);
    } catch (requestError) {
      setError(requestError.message || "We could not submit the booking.");
    } finally {
      setSubmitting(false);
    }
  }

  if (confirmation) {
    return (
      <main className="min-h-screen bg-paper px-5 py-10 text-ink">
        <div className="mx-auto max-w-2xl rounded-3xl border border-amethyst/30 bg-white p-6 text-center shadow-xl sm:p-10">
          <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-ink text-pearl">
            <Check />
          </span>
          <p className="mt-5 text-xs tracking-[0.18em] text-amethyst uppercase">Booking received</p>
          <h1 className="mt-2 font-display text-5xl">Thank you, {confirmation.name || draft.name}.</h1>
          <p className="mt-4 text-sm text-ink/70">
            Reference <strong>{confirmation.ref || "AJV-MOCK"}</strong>. Ajova will confirm availability.
          </p>
          <Link className="mt-7 inline-flex rounded-full bg-ink px-6 py-3 text-sm text-pearl" to="/">
            Back to Ajova
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-paper px-5 py-8 text-ink">
      <div className="mx-auto max-w-4xl">
        <Link to="/" className="inline-flex items-center gap-2 text-sm text-ink/70 hover:text-ink">
          <ArrowLeft className="h-4 w-4" /> Back home
        </Link>
        <header className="mt-6">
          <p className="text-xs tracking-[0.18em] text-amethyst uppercase">Ajova booking</p>
          <h1 className="mt-2 font-display text-5xl">Plan your visit</h1>
          <div className="mt-6 grid grid-cols-4 gap-2" aria-label="Booking progress">
            {STEPS.map((label, index) => (
              <div key={label} className={index <= step ? "text-ink" : "text-ink/35"}>
                <div className={`h-1 rounded-full ${index <= step ? "bg-amethyst" : "bg-ink/10"}`} />
                <span className="mt-2 block text-[10px] tracking-wide uppercase">{label}</span>
              </div>
            ))}
          </div>
        </header>

        <section className="mt-8 rounded-3xl border border-amethyst/20 bg-white p-5 shadow-sm sm:p-8">
          {step === 0 ? (
            <div>
              <h2 className="font-display text-4xl">Choose your door</h2>
              <div className="mt-5 grid gap-3 md:grid-cols-3">
                {BRANCHES.map((branch) => (
                  <button
                    key={branch.id}
                    type="button"
                    aria-pressed={draft.branchId === branch.id}
                    onClick={() => draft.setBranchId(branch.id)}
                    className={`rounded-2xl border p-4 text-left ${draft.branchId === branch.id ? "border-amethyst bg-amethyst/10" : "border-ink/10"}`}
                  >
                    <strong className="font-display text-2xl">{branch.name}</strong>
                    <span className="mt-1 block text-xs text-ink/60">{branch.street}</span>
                  </button>
                ))}
              </div>
            </div>
          ) : null}

          {step === 1 ? (
            <div>
              <h2 className="font-display text-4xl">{BRANCH_BY_ID[draft.branchId].name} services</h2>
              <div className="mt-5 grid gap-3 md:grid-cols-2">
                {groups.flatMap((group) => group.services).map((service) => (
                  <button
                    key={service.id}
                    type="button"
                    aria-pressed={draft.picks.includes(service.id)}
                    onClick={() => toggleService(service.id)}
                    className={`rounded-2xl border p-4 text-left ${draft.picks.includes(service.id) ? "border-amethyst bg-amethyst/10" : "border-ink/10"}`}
                  >
                    <strong>{service.name}</strong>
                    <span className="mt-1 block text-xs leading-relaxed text-ink/60">{service.detail}</span>
                  </button>
                ))}
              </div>
            </div>
          ) : null}

          {step === 2 ? (
            <div>
              <h2 className="font-display text-4xl">Choose date and time</h2>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <label className="text-sm">
                  Date
                  <input
                    type="date"
                    value={draft.date}
                    onChange={(event) => draft.setDate(event.target.value)}
                    className="mt-2 min-h-12 w-full rounded-xl border border-ink/15 px-3"
                  />
                </label>
                <label className="text-sm">
                  Time
                  <select
                    value={draft.time}
                    onChange={(event) => draft.setTime(event.target.value)}
                    className="mt-2 min-h-12 w-full rounded-xl border border-ink/15 px-3"
                  >
                    {TIMES.map((slot) => (
                      <option key={slot.value} value={slot.value}>{slot.label}</option>
                    ))}
                  </select>
                </label>
              </div>
            </div>
          ) : null}

          {step === 3 ? (
            <div>
              <h2 className="font-display text-4xl">Your details</h2>
              <div className="mt-5 grid gap-4">
                <label className="text-sm">
                  Name
                  <input value={draft.name} onChange={(event) => draft.setName(event.target.value)} className="mt-2 min-h-12 w-full rounded-xl border border-ink/15 px-3" />
                </label>
                <label className="text-sm">
                  Preferred artist (optional)
                  <input value={draft.artist} onChange={(event) => draft.setArtist(event.target.value)} className="mt-2 min-h-12 w-full rounded-xl border border-ink/15 px-3" />
                </label>
                <label className="text-sm">
                  Note (optional)
                  <textarea value={draft.note} onChange={(event) => draft.setNote(event.target.value)} className="mt-2 min-h-24 w-full rounded-xl border border-ink/15 px-3 py-3" />
                </label>
              </div>
              <div className="mt-5 rounded-2xl bg-ink p-4 text-sm text-pearl">
                <strong>{BRANCH_BY_ID[draft.branchId].name}</strong>
                <span className="block text-pearl/70">{selected.map((service) => service.name).join(", ")}</span>
                <span className="block text-pearl/70">{draft.date} at {draft.time}</span>
              </div>
            </div>
          ) : null}

          {error ? <p role="alert" className="mt-5 text-sm text-red-700">{error}</p> : null}

          <div className="mt-8 flex justify-between gap-3">
            <button type="button" disabled={step === 0} onClick={() => setStep((current) => current - 1)} className="min-h-11 rounded-full border border-ink/15 px-5 disabled:opacity-40">
              Back
            </button>
            {step < STEPS.length - 1 ? (
              <button type="button" disabled={!canContinue()} onClick={() => setStep((current) => current + 1)} className="min-h-11 rounded-full bg-ink px-6 text-pearl disabled:opacity-40">
                Continue
              </button>
            ) : (
              <button type="button" disabled={submitting || !canContinue()} onClick={submit} className="min-h-11 rounded-full bg-ink px-6 text-pearl disabled:opacity-40">
                {submitting ? "Submitting…" : "Request booking"}
              </button>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}
