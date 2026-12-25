export function formatClock(value) {
  const [hourPart = "0", minutePart = "00"] = value.split(":");
  const hour = Number(hourPart);
  return `${hour % 12 || 12}:${minutePart} ${hour >= 12 ? "pm" : "am"}`;
}

export function formatDisplayDate(iso) {
  if (!iso) return "—";
  const parsed = new Date(`${iso}T12:00:00Z`);
  if (Number.isNaN(parsed.getTime())) return iso;
  return new Intl.DateTimeFormat("en-KE", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(parsed);
}

export function formatPrice(kes) {
  if (typeof kes !== "number" || Number.isNaN(kes)) return null;
  return `KES ${kes.toLocaleString("en-KE")}`;
}

export function formatDuration(mins) {
  if (typeof mins !== "number" || mins <= 0) return null;
  if (mins < 60) return `${mins} min`;
  const hours = Math.floor(mins / 60);
  const rem = mins % 60;
  return rem ? `${hours}h ${rem}m` : `${hours}h`;
}

export function summarizeSelection(services) {
  const totalPrice =
    services.every((s) => typeof s.price === "number") && services.length > 0
      ? services.reduce((sum, s) => sum + s.price, 0)
      : null;
  const totalMinutes = services.reduce(
    (sum, s) => sum + (typeof s.duration === "number" ? s.duration : 0),
    0,
  );
  return {
    totalPrice: formatPrice(totalPrice),
    totalDuration: totalMinutes > 0 ? formatDuration(totalMinutes) : null,
  };
}
