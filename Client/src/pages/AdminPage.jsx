import { useState } from "react";
import { ArrowLeft, CheckCircle2, KeyRound, RefreshCw, Save, XCircle } from "lucide-react";
import {
  fetchAdminBookings,
  fetchServices,
  hasApi,
  updateAdminBooking,
  updateAdminService,
} from "../services/api.js";
import { formatClock, formatPrice } from "../utils/format.js";

const KEY_STORAGE = "ajova-admin-key";

export function AdminPage() {
  const [adminKey, setAdminKey] = useState(() => {
    try {
      return sessionStorage.getItem(KEY_STORAGE) || "";
    } catch {
      return "";
    }
  });
  const [connected, setConnected] = useState(false);
  const [tab, setTab] = useState("bookings");
  const [bookings, setBookings] = useState([]);
  const [services, setServices] = useState([]);
  const [drafts, setDrafts] = useState({});
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function loadAll(keyToUse = adminKey) {
    if (!hasApi) {
      setError("Set VITE_API_URL in Client/.env (e.g. http://localhost:4000) to connect the backend.");
      return;
    }
    if (!keyToUse.trim()) {
      setError("Enter your ADMIN_API_KEY from Server/.env.");
      return;
    }
    setLoading(true);
    setError("");
    setMessage("");
    try {
      const [bookingData, serviceData] = await Promise.all([
        fetchAdminBookings(keyToUse.trim()),
        fetchServices(),
      ]);
      setBookings(bookingData.bookings || []);
      const flatServices = (serviceData.groups || []).flatMap((g) =>
        g.services.map((s) => ({ ...s, groupTitle: g.title })),
      );
      setServices(flatServices);
      setDrafts(
        Object.fromEntries(
          flatServices.map((s) => [s.id, { price: s.price ?? "", duration: s.duration ?? "" }]),
        ),
      );
      try {
        sessionStorage.setItem(KEY_STORAGE, keyToUse.trim());
      } catch {
        // Session storage unavailable.
      }
      setConnected(true);
    } catch (err) {
      setError(err.message || "Could not connect to Server/.");
    } finally {
      setLoading(false);
    }
  }

  async function setBookingStatus(id, status) {
    setError("");
    setMessage("");
    try {
      const res = await updateAdminBooking(adminKey.trim(), id, { status });
      setBookings((prev) => prev.map((b) => (b.id === id ? res.booking : b)));
      setMessage(`Updated booking ${res.booking.ref} to ${status}.`);
    } catch (err) {
      setError(err.message);
    }
  }

  async function saveService(id) {
    const draft = drafts[id];
    if (!draft) return;
    setError("");
    setMessage("");
    const price = draft.price === "" ? null : Number(draft.price);
    const duration = draft.duration === "" ? null : Number(draft.duration);
    if (price !== null && (Number.isNaN(price) || price < 0)) {
      setError("Price must be a positive number in KES or blank.");
      return;
    }
    if (duration !== null && (Number.isNaN(duration) || duration <= 0)) {
      setError("Duration must be positive minutes or blank.");
      return;
    }
    try {
      await updateAdminService(adminKey.trim(), id, { price, duration });
      setServices((prev) => prev.map((s) => (s.id === id ? { ...s, price, duration } : s)));
      setMessage("Service pricing & duration saved.");
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="ambient-dark min-h-screen px-5 py-10 text-pearl">
      <div className="mx-auto max-w-5xl">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <a
              href="#top"
              className="inline-flex items-center gap-1.5 text-xs text-amethyst-bright hover:underline"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              Back to Ajova website
            </a>
            <h1 className="mt-2 font-display text-4xl sm:text-5xl">Ajova Staff Admin</h1>
            <p className="mt-1 text-sm text-pearl/70">
              Manage bookings, service prices, and appointment durations.
            </p>
          </div>
          {connected ? (
            <button
              type="button"
              onClick={() => loadAll()}
              disabled={loading}
              className="glass-pill-dark inline-flex min-h-10 items-center gap-2 rounded-full px-4 text-xs text-pearl hover:border-amethyst/70"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} aria-hidden="true" />
              Refresh
            </button>
          ) : null}
        </div>

        {!connected ? (
          <div className="glass-card-dark mt-8 max-w-lg p-6 sm:p-8">
            <div className="flex items-center gap-2 text-amethyst-bright">
              <KeyRound className="h-4 w-4" aria-hidden="true" />
              <span className="text-xs tracking-[0.16em] uppercase">Admin sign-in</span>
            </div>
            <p className="mt-3 text-sm text-pearl/80">
              {hasApi
                ? "Enter your ADMIN_API_KEY from Server/.env to load bookings and services."
                : "Backend API URL isn't set yet. Start Server/ and add VITE_API_URL=http://localhost:4000 to Client/.env, then rebuild/restart Vite."}
            </p>
            <label className="mt-5 block text-[11px] tracking-[0.16em] text-pearl/75 uppercase">
              Admin key
              <input
                type="password"
                value={adminKey}
                onChange={(e) => setAdminKey(e.target.value)}
                placeholder="Paste ADMIN_API_KEY"
                className="field mt-2"
              />
            </label>
            <button
              type="button"
              onClick={() => loadAll()}
              disabled={loading}
              className="mt-5 inline-flex min-h-11 items-center rounded-full bg-amethyst px-6 text-sm font-medium text-ink hover:bg-amethyst-bright disabled:opacity-60"
            >
              {loading ? "Connecting..." : "Open dashboard"}
            </button>
            {error ? <p className="mt-3 text-sm text-amethyst-bright">{error}</p> : null}
          </div>
        ) : (
          <div className="mt-8">
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setTab("bookings")}
                className={`min-h-10 rounded-full px-5 text-xs font-medium transition-colors ${
                  tab === "bookings" ? "bg-amethyst text-ink" : "glass-pill-dark text-pearl/80"
                }`}
              >
                Bookings ({bookings.length})
              </button>
              <button
                type="button"
                onClick={() => setTab("services")}
                className={`min-h-10 rounded-full px-5 text-xs font-medium transition-colors ${
                  tab === "services" ? "bg-amethyst text-ink" : "glass-pill-dark text-pearl/80"
                }`}
              >
                Services & Pricing ({services.length})
              </button>
            </div>

            {message ? <p className="mt-4 text-sm text-emerald-300">{message}</p> : null}
            {error ? <p className="mt-4 text-sm text-amethyst-bright">{error}</p> : null}

            {tab === "bookings" ? (
              <div className="mt-6 grid gap-3">
                {bookings.length === 0 ? (
                  <div className="glass-card-dark p-8 text-center text-sm text-pearl/70">
                    No bookings yet.
                  </div>
                ) : (
                  bookings.map((b) => (
                    <div
                      key={b.id}
                      className="glass-card-dark flex flex-wrap items-center justify-between gap-4 p-5"
                    >
                      <div>
                        <p className="text-xs tracking-[0.14em] text-amethyst-bright uppercase">
                          {b.ref} · {b.branchName} · <span className="text-pearl">{b.status}</span>
                        </p>
                        <h2 className="mt-1 font-display text-2xl text-pearl">{b.name}</h2>
                        <p className="text-xs text-pearl/75">
                          {b.date} at {formatClock(b.time)} · {b.serviceNames.join(", ")}
                        </p>
                        {b.artist ? <p className="mt-1 text-xs text-pearl/65">Artist: {b.artist}</p> : null}
                        {b.note ? <p className="mt-1 text-xs text-pearl/65">Note: {b.note}</p> : null}
                        {b.depositStatus ? (
                          <p className="mt-1 text-[11px] text-emerald-300">Deposit: {b.depositStatus}</p>
                        ) : null}
                      </div>
                      <div className="flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={() => setBookingStatus(b.id, "confirmed")}
                          className="inline-flex min-h-9 items-center gap-1 rounded-full bg-emerald-500/85 px-3.5 text-xs font-medium text-white hover:bg-emerald-500"
                        >
                          <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                          Confirm
                        </button>
                        <button
                          type="button"
                          onClick={() => setBookingStatus(b.id, "cancelled")}
                          className="inline-flex min-h-9 items-center gap-1 rounded-full border border-white/20 px-3.5 text-xs text-pearl/80 hover:border-red-300/60 hover:text-red-200"
                        >
                          <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
                          Cancel
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            ) : (
              <div className="mt-6 grid gap-3">
                {services.map((s) => {
                  const d = drafts[s.id] || { price: "", duration: "" };
                  return (
                    <div
                      key={s.id}
                      className="glass-card-dark flex flex-wrap items-center justify-between gap-4 p-4"
                    >
                      <div className="min-w-[12rem]">
                        <p className="text-[11px] tracking-[0.14em] text-amethyst-bright uppercase">
                          {s.groupTitle}
                        </p>
                        <p className="text-sm font-medium text-pearl">{s.name}</p>
                        <p className="text-xs text-pearl/60">
                          Current: {formatPrice(s.price) || "Unset"} ·{" "}
                          {s.duration ? `${s.duration} min` : "Unset"}
                        </p>
                      </div>
                      <div className="flex flex-wrap items-end gap-2">
                        <label className="text-[10px] tracking-wider text-pearl/70 uppercase">
                          Price (KES)
                          <input
                            type="number"
                            min="0"
                            value={d.price}
                            onChange={(e) =>
                              setDrafts((prev) => ({
                                ...prev,
                                [s.id]: { ...d, price: e.target.value },
                              }))
                            }
                            className="field mt-1 w-28 py-2 text-xs"
                          />
                        </label>
                        <label className="text-[10px] tracking-wider text-pearl/70 uppercase">
                          Mins
                          <input
                            type="number"
                            min="5"
                            value={d.duration}
                            onChange={(e) =>
                              setDrafts((prev) => ({
                                ...prev,
                                [s.id]: { ...d, duration: e.target.value },
                              }))
                            }
                            className="field mt-1 w-24 py-2 text-xs"
                          />
                        </label>
                        <button
                          type="button"
                          onClick={() => saveService(s.id)}
                          className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-amethyst px-4 text-xs font-medium text-ink hover:bg-amethyst-bright"
                        >
                          <Save className="h-3.5 w-3.5" aria-hidden="true" />
                          Save
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
