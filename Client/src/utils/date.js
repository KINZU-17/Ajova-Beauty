import { CLOSE_MIN, OPEN_MIN } from "../data/branches.js";
import { formatClock } from "./format.js";

export const TIMES = Array.from({ length: 25 }, (_, index) => {
  const minutes = OPEN_MIN + index * 30;
  const hour = Math.floor(minutes / 60);
  const minute = minutes % 60;
  const value = `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`;
  return { value, label: formatClock(value) };
});

export function nairobiNow() {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("en-GB", {
      timeZone: "Africa/Nairobi",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23",
    })
      .formatToParts(new Date())
      .map((part) => [part.type, part.value]),
  );
  const hour = Number(parts.hour);
  const minute = Number(parts.minute);
  return {
    iso: `${parts.year}-${parts.month}-${parts.day}`,
    hm: `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`,
    minutes: hour * 60 + minute,
  };
}

export function isOpen(clock) {
  return clock.minutes >= OPEN_MIN && clock.minutes < CLOSE_MIN;
}

export function addDaysIso(iso, days) {
  const parsed = new Date(`${iso}T12:00:00Z`);
  if (Number.isNaN(parsed.getTime())) return iso;
  parsed.setUTCDate(parsed.getUTCDate() + days);
  return parsed.toISOString().slice(0, 10);
}

export function upcomingWeekendIso(iso) {
  const parsed = new Date(`${iso}T12:00:00Z`);
  if (Number.isNaN(parsed.getTime())) return iso;
  const day = parsed.getUTCDay();
  const offset = day === 6 || day === 0 ? 0 : 6 - day;
  return addDaysIso(iso, offset);
}
