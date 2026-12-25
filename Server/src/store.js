import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";
import { createSeedData } from "./data/seed.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DB_DIR = path.resolve(__dirname, "../data");
const DB_PATH = path.join(DB_DIR, "db.json");

function ensureLoaded() {
  fs.mkdirSync(DB_DIR, { recursive: true });
  if (!fs.existsSync(DB_PATH)) {
    const seed = createSeedData();
    saveDb(seed);
    return seed;
  }
  return JSON.parse(fs.readFileSync(DB_PATH, "utf8"));
}

function saveDb(db) {
  fs.mkdirSync(DB_DIR, { recursive: true });
  const tmp = `${DB_PATH}.tmp`;
  fs.writeFileSync(tmp, JSON.stringify(db, null, 2), "utf8");
  fs.renameSync(tmp, DB_PATH);
}

export function getBranches() {
  return ensureLoaded().branches;
}

export function getGroups(branchId) {
  const db = ensureLoaded();
  if (!branchId) return db.groups;
  const branch = db.branches.find((b) => b.id === branchId);
  if (!branch) return [];
  return db.groups.filter((g) => branch.groupIds.includes(g.id));
}

export function updateService(serviceId, patch) {
  const db = ensureLoaded();
  for (const group of db.groups) {
    const service = group.services.find((s) => s.id === serviceId);
    if (service) {
      if ("price" in patch) service.price = patch.price;
      if ("duration" in patch) service.duration = patch.duration;
      if (typeof patch.name === "string" && patch.name.trim()) service.name = patch.name.trim();
      if (typeof patch.detail === "string" && patch.detail.trim()) service.detail = patch.detail.trim();
      saveDb(db);
      return service;
    }
  }
  return null;
}

export function getStaff(branchId) {
  const db = ensureLoaded();
  return branchId ? db.staff.filter((s) => s.branchId === branchId) : db.staff;
}

export function getBookedTimes(branchId, date) {
  const db = ensureLoaded();
  return db.bookings
    .filter((b) => b.branchId === branchId && b.date === date && b.status !== "cancelled")
    .map((b) => b.time);
}

export function listBookings({ branchId, status, date } = {}) {
  const db = ensureLoaded();
  return db.bookings
    .filter((b) => (!branchId || b.branchId === branchId) && (!status || b.status === status) && (!date || b.date === date))
    .sort((a, b) => (b.createdAt || "").localeCompare(a.createdAt || ""));
}

export function findBookingById(id) {
  return ensureLoaded().bookings.find((b) => b.id === id) || null;
}

export function createBooking({ branchId, serviceIds, lookIds = [], name, artist = "", note = "", date, time, phone = "" }) {
  const db = ensureLoaded();
  const branch = db.branches.find((b) => b.id === branchId);
  if (!branch) throw new Error("Invalid branch.");

  const allowedServices = db.groups
    .filter((g) => branch.groupIds.includes(g.id))
    .flatMap((g) => g.services);
  const serviceMap = new Map(allowedServices.map((s) => [s.id, s]));
  const selected = serviceIds.map((id) => serviceMap.get(id)).filter(Boolean);
  if (!selected.length) throw new Error("Select at least one valid service for this branch.");

  const conflict = db.bookings.some(
    (b) => b.branchId === branchId && b.date === date && b.time === time && b.status !== "cancelled",
  );
  if (conflict) {
    const err = new Error("That time slot is already requested for this branch. Please choose another time.");
    err.statusCode = 409;
    throw err;
  }

  const booking = {
    id: crypto.randomUUID(),
    ref: `AJV-${crypto.randomBytes(2).toString("hex").toUpperCase()}`,
    branchId,
    branchName: branch.name,
    branchPhone: branch.phone,
    serviceIds: selected.map((s) => s.id),
    serviceNames: selected.map((s) => s.name),
    lookIds,
    name: name.trim(),
    phone: phone.trim(),
    artist: artist.trim(),
    note: note.trim(),
    date,
    time,
    status: "pending",
    depositStatus: "unpaid",
    createdAt: new Date().toISOString(),
  };

  db.bookings.push(booking);
  saveDb(db);
  return booking;
}

export function updateBooking(id, patch) {
  const db = ensureLoaded();
  const booking = db.bookings.find((b) => b.id === id);
  if (!booking) return null;
  if (["pending", "confirmed", "cancelled", "completed"].includes(patch.status)) {
    booking.status = patch.status;
  }
  if (["unpaid", "pending", "paid"].includes(patch.depositStatus)) {
    booking.depositStatus = patch.depositStatus;
  }
  if (typeof patch.mpesaCheckoutRequestId === "string") {
    booking.mpesaCheckoutRequestId = patch.mpesaCheckoutRequestId;
  }
  if (typeof patch.mpesaReceipt === "string") {
    booking.mpesaReceipt = patch.mpesaReceipt;
  }
  booking.updatedAt = new Date().toISOString();
  saveDb(db);
  return booking;
}

export function recordMpesaCallback(checkoutRequestId, resultCode, receipt = "") {
  const db = ensureLoaded();
  const booking = db.bookings.find((b) => b.mpesaCheckoutRequestId === checkoutRequestId);
  if (!booking) return null;
  booking.depositStatus = resultCode === 0 ? "paid" : "unpaid";
  if (receipt) booking.mpesaReceipt = receipt;
  booking.updatedAt = new Date().toISOString();
  db.payments.push({
    checkoutRequestId,
    bookingId: booking.id,
    resultCode,
    receipt,
    receivedAt: new Date().toISOString(),
  });
  saveDb(db);
  return booking;
}
