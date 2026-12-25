import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { BRANCH_BY_ID } from "../data/branches.js";
import { SERVICE_BY_ID, TRIO_SERVICE_IDS, groupsFor } from "../data/services.js";
import { GALLERY, LOOK_BY_ID } from "../data/gallery.js";
import { formatClock, formatDisplayDate, summarizeSelection } from "../utils/format.js";
import { isOpen } from "../utils/date.js";
import { whatsappUrl } from "../utils/links.js";
import { createBooking } from "../services/api.js";
import { useBookingDraft } from "../hooks/useBookingDraft.js";
import { useBackendSync } from "../hooks/useBackendSync.js";
import { AnnouncementBanner } from "../components/layout/AnnouncementBanner.jsx";
import { Header } from "../components/layout/Header.jsx";
import { Footer } from "../components/layout/Footer.jsx";
import { StickyBookingBar } from "../components/layout/StickyBookingBar.jsx";
import { WhatsAppBubble } from "../components/layout/WhatsAppBubble.jsx";
import { HeroSection } from "../components/sections/HeroSection.jsx";
import { ServicesSection } from "../components/sections/ServicesSection.jsx";
import { LookbookSection } from "../components/sections/LookbookSection.jsx";
import { StudioSection } from "../components/sections/StudioSection.jsx";
import { CareSection } from "../components/sections/CareSection.jsx";
import { FaqSection } from "../components/sections/FaqSection.jsx";
import { ReviewsSection } from "../components/sections/ReviewsSection.jsx";
import { GallerySection } from "../components/sections/GallerySection.jsx";
import { VisitSection } from "../components/sections/VisitSection.jsx";
import { BookingCard } from "../components/booking/BookingCard.jsx";
import { LightboxDialog } from "../components/common/LightboxDialog.jsx";

export function HomePage() {
  const location = useLocation();
  const draft = useBookingDraft();
  const { branchId, picks, looks, name, artist, note, date, time, banner, clock } = draft;
  const { serviceOverrides, bookedTimes, setBookedTimes, hasApi } = useBackendSync(branchId, date);

  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);
  const [traySeen, setTraySeen] = useState(true);
  const [careOpen, setCareOpen] = useState("Nails");
  const [menuOpen, setMenuOpen] = useState(false);
  const [galleryFilter, setGalleryFilter] = useState("All");
  const [light, setLight] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [confirmation, setConfirmation] = useState(null);
  const trayRef = useRef(null);

  useEffect(() => {
    if (!location.hash) return;
    const frame = window.requestAnimationFrame(() => {
      document.querySelector(location.hash)?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [location.hash]);

  const branch = BRANCH_BY_ID[branchId];
  const groups = groupsFor(branchId, serviceOverrides);
  const signature = groups.filter((group) => group.id !== "salon" && group.id !== "barber");
  const house = groups.filter((group) => group.id === "salon" || group.id === "barber");
  const open = clock ? isOpen(clock) : null;

  const filteredGallery = useMemo(
    () => (galleryFilter === "All" ? GALLERY : GALLERY.filter((item) => item.category === galleryFilter)),
    [galleryFilter],
  );

  useEffect(() => {
    const node = trayRef.current;
    if (!node) return undefined;
    const observer = new IntersectionObserver(([entry]) => setTraySeen(Boolean(entry?.isIntersecting)), {
      threshold: 0.15,
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const selectedServices = picks
    .map((id) => {
      const base = SERVICE_BY_ID[id];
      if (!base) return null;
      return serviceOverrides[id] ? { ...base, ...serviceOverrides[id] } : base;
    })
    .filter(Boolean);
  const selectedLooks = looks.map((id) => LOOK_BY_ID[id]).filter(Boolean);
  const summary = summarizeSelection(selectedServices);

  const message = useMemo(() => {
    const lines = [
      `Hello ${branch.name}, I'd like to book a visit.`,
      "",
      `Branch: ${branch.name} — ${branch.street}`,
      `Services: ${selectedServices.map((service) => service.name).join(", ") || "—"}`,
    ];
    if (summary.totalPrice) lines.push(`Estimated total: ${summary.totalPrice}`);
    if (summary.totalDuration) lines.push(`Estimated duration: ${summary.totalDuration}`);
    if (selectedLooks.length) lines.push(`Reference style: ${selectedLooks.map((look) => look.name).join(", ")}`);
    if (artist.trim()) lines.push(`Preferred artist: ${artist.trim()}`);
    lines.push(`Name: ${name.trim() || "—"}`, `When: ${formatDisplayDate(date)} at ${formatClock(time)}`);
    if (note.trim()) lines.push(`Note: ${note.trim()}`);
    if (confirmation?.ref) lines.push(`Booking ref: ${confirmation.ref}`);
    lines.push("", "Please confirm this time is free.");
    return lines.join("\n");
  }, [
    branch,
    selectedServices,
    selectedLooks,
    artist,
    name,
    date,
    time,
    note,
    confirmation,
    summary.totalPrice,
    summary.totalDuration,
  ]);

  const waHref = whatsappUrl(branch.phone, message);
  const countLabel =
    picks.length === 0
      ? branch.name
      : `${picks.length} ${picks.length === 1 ? "service" : "services"}${summary.totalPrice ? ` · ${summary.totalPrice}` : ""}`;

  function validateBooking() {
    if (!clock) return "Give it a moment and try again.";
    if (!picks.length) return "Pick at least one service.";
    if (!name.trim()) return "Add your name so we know who to expect.";
    if (!date || date < clock.iso) return "Choose today or a later date.";
    if (date === clock.iso && time <= clock.hm) return "Choose a later time today, or another day.";
    if (bookedTimes.includes(time)) return "That slot was just booked — please choose another time.";
    return "";
  }

  function toggleService(id) {
    setError("");
    setConfirmation(null);
    if (picks.includes(id)) {
      draft.setPicks(picks.filter((item) => item !== id));
      draft.setLooks(looks.filter((lookId) => LOOK_BY_ID[lookId]?.serviceId !== id));
    } else {
      draft.setPicks([...picks, id]);
    }
  }

  function toggleLook(id) {
    setError("");
    setConfirmation(null);
    if (looks.includes(id)) {
      draft.setLooks(looks.filter((lookId) => lookId !== id));
      return;
    }
    const look = LOOK_BY_ID[id];
    if (!look) return;
    const allowed = new Set(groupsFor(branchId).flatMap((group) => group.services.map((service) => service.id)));
    if (!allowed.has(look.serviceId)) draft.setBranchId(look.branchId || "studio");
    draft.setPicks((prev) => (prev.includes(look.serviceId) ? prev : [...prev, look.serviceId]));
    draft.setLooks((prev) => [...prev, id]);
  }

  function changeBranch(id) {
    const allowed = new Set(groupsFor(id).flatMap((group) => group.services.map((service) => service.id)));
    const nextPicks = picks.filter((serviceId) => allowed.has(serviceId));
    draft.setBranchId(id);
    draft.setPicks(nextPicks);
    draft.setLooks(looks.filter((lookId) => nextPicks.includes(LOOK_BY_ID[lookId]?.serviceId)));
    setError("");
    setConfirmation(null);
  }

  function addTrio() {
    draft.setBranchId("studio");
    draft.setPicks((prev) => Array.from(new Set([...prev, ...TRIO_SERVICE_IDS])));
    setError("");
    setConfirmation(null);
    document.getElementById("book")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  const stepGallery = useCallback((delta) => {
    setLight((prev) => (prev ? { index: (prev.index + delta + GALLERY.length) % GALLERY.length } : null));
  }, []);

  function handleWhatsAppClick(event) {
    const problem = validateBooking();
    setError(problem);
    if (problem) event.preventDefault();
  }

  async function handleSubmitLiveBooking() {
    const problem = validateBooking();
    if (problem) {
      setError(problem);
      return;
    }
    setSubmitting(true);
    setError("");
    try {
      const res = await createBooking({
        branchId,
        serviceIds: picks,
        lookIds: looks,
        name: name.trim(),
        artist: artist.trim(),
        note: note.trim(),
        date,
        time,
      });
      setConfirmation({ ref: res.booking.ref, date: res.booking.date, time: formatClock(res.booking.time) });
      setBookedTimes((prev) => (prev.includes(time) ? prev : [...prev, time]));
    } catch (err) {
      setError(err.message || "Could not save booking online — send on WhatsApp instead.");
    } finally {
      setSubmitting(false);
    }
  }

  async function copyMessage() {
    const problem = validateBooking();
    if (problem) {
      setError(problem);
      return;
    }
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      setError("");
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setError("Couldn't copy automatically — use WhatsApp directly below.");
    }
  }

  return (
    <div className="bg-paper text-ink min-h-screen">
      <a
        href="#main"
        className="focus:bg-pearl focus:text-ink sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:px-4 focus:py-2"
      >
        Skip to content
      </a>

      {banner ? <AnnouncementBanner onClose={() => draft.setBanner(false)} /> : null}

      <Header
        menuOpen={menuOpen}
        onToggleMenu={() => setMenuOpen((value) => !value)}
        onCloseMenu={() => setMenuOpen(false)}
      />

      <main id="main">
        <HeroSection branch={branch} branchId={branchId} open={open} onSelectBranch={changeBranch} />

        <ServicesSection
          branch={branch}
          open={open}
          signature={signature}
          house={house}
          picks={picks}
          onToggleService={toggleService}
        >
          <BookingCard
            trayRef={trayRef}
            branch={branch}
            picks={picks}
            selectedServices={selectedServices}
            selectedLooks={selectedLooks}
            summary={summary}
            name={name}
            artist={artist}
            note={note}
            date={date}
            time={time}
            clock={clock}
            error={error}
            copied={copied}
            waHref={waHref}
            liveBooking={{ enabled: hasApi, bookedTimes, submitting, confirmation }}
            onNameChange={(value) => {
              draft.setName(value);
              setError("");
            }}
            onArtistChange={(value) => {
              draft.setArtist(value);
              setError("");
            }}
            onNoteChange={(value) => {
              draft.setNote(value);
              setError("");
            }}
            onDateChange={(value) => {
              draft.setDate(value);
              setError("");
              setConfirmation(null);
            }}
            onTimeChange={(value) => {
              draft.setTime(value);
              setError("");
              setConfirmation(null);
            }}
            onToggleService={toggleService}
            onWhatsAppClick={handleWhatsAppClick}
            onCopyMessage={copyMessage}
            onSubmitLiveBooking={handleSubmitLiveBooking}
          />
        </ServicesSection>

        <LookbookSection looks={looks} onToggleLook={toggleLook} />
        <StudioSection onAddTrio={addTrio} />
        <CareSection careOpen={careOpen} onToggleCare={setCareOpen} />
        <FaqSection />
        <ReviewsSection />
        <GallerySection
          filter={galleryFilter}
          items={filteredGallery}
          onFilterChange={setGalleryFilter}
          onOpenPhoto={(index) => setLight({ index })}
        />
        <VisitSection branch={branch} branchId={branchId} onSelectBranch={changeBranch} />
      </main>

      <Footer traySeen={traySeen} />

      {!traySeen ? <StickyBookingBar branch={branch} countLabel={countLabel} hasPicks={picks.length > 0} /> : null}

      <WhatsAppBubble branch={branch} open={open} traySeen={traySeen} hasPicks={picks.length > 0} waHref={waHref} />

      <LightboxDialog light={light} onClose={() => setLight(null)} onStep={stepGallery} />
    </div>
  );
}
