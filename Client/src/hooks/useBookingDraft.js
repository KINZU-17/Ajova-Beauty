import { useEffect, useState } from "react";
import { validBranch } from "../data/branches.js";
import { SERVICE_BY_ID } from "../data/services.js";
import { LOOK_BY_ID } from "../data/gallery.js";
import { TIMES, nairobiNow } from "../utils/date.js";

const STORE_KEY = "ajova-visit";

function loadInitialVisit() {
  const now = nairobiNow();
  const defaults = {
    branchId: "studio",
    picks: [],
    looks: [],
    name: "",
    artist: "",
    note: "",
    date: now.iso,
    time: "10:00",
    banner: true,
    clock: now,
  };
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (!raw) return defaults;
    const saved = JSON.parse(raw);
    return {
      branchId: validBranch(saved.branchId) ? saved.branchId : defaults.branchId,
      picks: Array.isArray(saved.picks) ? saved.picks.filter((id) => SERVICE_BY_ID[id]) : defaults.picks,
      looks: Array.isArray(saved.looks) ? saved.looks.filter((id) => LOOK_BY_ID[id]) : defaults.looks,
      name: typeof saved.name === "string" ? saved.name : defaults.name,
      artist: typeof saved.artist === "string" ? saved.artist : defaults.artist,
      note: typeof saved.note === "string" ? saved.note : defaults.note,
      date: typeof saved.date === "string" && saved.date >= now.iso ? saved.date : defaults.date,
      time:
        typeof saved.time === "string" && TIMES.some((slot) => slot.value === saved.time)
          ? saved.time
          : defaults.time,
      banner: saved.banner === false ? false : true,
      clock: now,
    };
  } catch {
    return defaults;
  }
}

export function useBookingDraft() {
  const [initial] = useState(loadInitialVisit);
  const [branchId, setBranchId] = useState(initial.branchId);
  const [picks, setPicks] = useState(initial.picks);
  const [looks, setLooks] = useState(initial.looks);
  const [name, setName] = useState(initial.name);
  const [artist, setArtist] = useState(initial.artist);
  const [note, setNote] = useState(initial.note);
  const [date, setDate] = useState(initial.date);
  const [time, setTime] = useState(initial.time);
  const [banner, setBanner] = useState(initial.banner);
  const [clock, setClock] = useState(initial.clock);

  useEffect(() => {
    const timer = window.setInterval(() => setClock(nairobiNow()), 60_000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORE_KEY,
        JSON.stringify({ branchId, picks, looks, name, artist, note, date, time, banner }),
      );
    } catch {
      // Continue normally when browser storage is unavailable.
    }
  }, [branchId, picks, looks, name, artist, note, date, time, banner]);

  return {
    branchId,
    setBranchId,
    picks,
    setPicks,
    looks,
    setLooks,
    name,
    setName,
    artist,
    setArtist,
    note,
    setNote,
    date,
    setDate,
    time,
    setTime,
    banner,
    setBanner,
    clock,
  };
}
