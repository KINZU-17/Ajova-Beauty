import "dotenv/config";
import express from "express";
import cors from "cors";
import {
  createBooking,
  findBookingById,
  getBookedTimes,
  getBranches,
  getGroups,
  getStaff,
  listBookings,
  recordMpesaCallback,
  updateBooking,
  updateService,
} from "./store.js";
import { initiateStkPush, isMpesaConfigured } from "./integrations/mpesa.js";
import { sendBookingReminder } from "./integrations/reminders.js";

const app = express();
const PORT = Number(process.env.PORT || 4000);
const CORS_ORIGIN = process.env.CORS_ORIGIN || "http://localhost:5173";

app.use(cors({ origin: CORS_ORIGIN.split(",").map((o) => o.trim()) }));
app.use(express.json());

function requireAdmin(req, res, next) {
  const expected = process.env.ADMIN_API_KEY;
  if (!expected) {
    return res.status(503).json({ error: "ADMIN_API_KEY is not set in Server/.env." });
  }
  if (req.header("x-admin-key") !== expected) {
    return res.status(401).json({ error: "Unauthorized admin key." });
  }
  return next();
}

app.get("/api/health", (_req, res) => {
  res.json({
    ok: true,
    service: "ajova-beauty-server",
    mpesaConfigured: isMpesaConfigured(),
    time: new Date().toISOString(),
  });
});

app.get("/api/branches", (_req, res) => {
  res.json({ branches: getBranches() });
});

app.get("/api/services", (req, res) => {
  const branchId = typeof req.query.branch === "string" ? req.query.branch : "";
  res.json({ groups: getGroups(branchId) });
});

app.patch("/api/services/:id", requireAdmin, (req, res) => {
  const { price, duration, name, detail } = req.body || {};
  const patch = {};
  if (price === null || (typeof price === "number" && Number.isFinite(price) && price >= 0)) patch.price = price;
  if (duration === null || (typeof duration === "number" && Number.isFinite(duration) && duration > 0)) {
    patch.duration = duration;
  }
  if (typeof name === "string") patch.name = name;
  if (typeof detail === "string") patch.detail = detail;
  const updated = updateService(req.params.id, patch);
  if (!updated) return res.status(404).json({ error: "Service not found." });
  return res.json({ service: updated });
});

app.get("/api/staff", (req, res) => {
  const branchId = typeof req.query.branch === "string" ? req.query.branch : "";
  res.json({ staff: getStaff(branchId) });
});

app.get("/api/slots", (req, res) => {
  const branchId = String(req.query.branch || "");
  const date = String(req.query.date || "");
  if (!branchId || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    return res.status(400).json({ error: "Provide valid branch and date (YYYY-MM-DD)." });
  }
  return res.json({ branchId, date, bookedTimes: getBookedTimes(branchId, date) });
});

app.post("/api/bookings", (req, res) => {
  try {
    const { branchId, serviceIds, lookIds, name, phone, artist, note, date, time } = req.body || {};
    if (!branchId || !Array.isArray(serviceIds) || !serviceIds.length) {
      return res.status(400).json({ error: "branchId and serviceIds are required." });
    }
    if (typeof name !== "string" || !name.trim()) {
      return res.status(400).json({ error: "Customer name is required." });
    }
    if (!/^\d{4}-\d{2}-\d{2}$/.test(String(date || "")) || !/^\d{2}:\d{2}$/.test(String(time || ""))) {
      return res.status(400).json({ error: "Valid date (YYYY-MM-DD) and time (HH:MM) are required." });
    }
    const booking = createBooking({ branchId, serviceIds, lookIds, name, phone, artist, note, date, time });
    const message = [
      `Hello ${booking.branchName}, I requested a booking.`,
      `Ref: ${booking.ref}`,
      `Services: ${booking.serviceNames.join(", ")}`,
      `Name: ${booking.name}`,
      `When: ${booking.date} at ${booking.time}`,
      ...(booking.artist ? [`Preferred artist: ${booking.artist}`] : []),
      ...(booking.note ? [`Note: ${booking.note}`] : []),
    ].join("\n");
    return res.status(201).json({
      booking,
      whatsappUrl: `https://wa.me/${booking.branchPhone.wa}?text=${encodeURIComponent(message)}`,
    });
  } catch (err) {
    return res.status(err.statusCode || 400).json({ error: err.message });
  }
});

app.get("/api/bookings", requireAdmin, (req, res) => {
  res.json({
    bookings: listBookings({
      branchId: typeof req.query.branch === "string" ? req.query.branch : "",
      status: typeof req.query.status === "string" ? req.query.status : "",
      date: typeof req.query.date === "string" ? req.query.date : "",
    }),
  });
});

app.patch("/api/bookings/:id", requireAdmin, (req, res) => {
  const updated = updateBooking(req.params.id, req.body || {});
  if (!updated) return res.status(404).json({ error: "Booking not found." });
  return res.json({ booking: updated });
});

app.post("/api/payments/mpesa/stk-push", async (req, res) => {
  try {
    const { bookingId, phone, amount } = req.body || {};
    const booking = findBookingById(bookingId);
    if (!booking) return res.status(404).json({ error: "Booking not found." });
    const result = await initiateStkPush({
      phone: phone || booking.phone,
      amount: amount || 500,
      accountReference: booking.ref,
      description: `Ajova deposit ${booking.ref}`,
    });
    updateBooking(booking.id, {
      depositStatus: "pending",
      mpesaCheckoutRequestId: result.CheckoutRequestID,
    });
    return res.json({ ok: true, mpesa: result });
  } catch (err) {
    return res.status(err.statusCode || 400).json({ error: err.message });
  }
});

app.post("/api/payments/mpesa/callback", (req, res) => {
  const cb = req.body?.Body?.stkCallback;
  if (cb?.CheckoutRequestID) {
    const items = cb.CallbackMetadata?.Item || [];
    const receipt = items.find((i) => i.Name === "MpesaReceiptNumber")?.Value || "";
    recordMpesaCallback(cb.CheckoutRequestID, cb.ResultCode, String(receipt));
  }
  res.json({ ResultCode: 0, ResultDesc: "Accepted" });
});

app.post("/api/reminders/send", requireAdmin, async (req, res) => {
  try {
    const { bookingId, channel = "sms" } = req.body || {};
    const booking = findBookingById(bookingId);
    if (!booking) return res.status(404).json({ error: "Booking not found." });
    if (!booking.phone) return res.status(400).json({ error: "Booking has no phone number." });
    const message = `Reminder: Your ${booking.branchName} appointment (${booking.ref}) is on ${booking.date} at ${booking.time}.`;
    const result = await sendBookingReminder({ channel, to: booking.phone, message });
    return res.json({ ok: true, result });
  } catch (err) {
    return res.status(err.statusCode || 400).json({ error: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`Ajova Beauty Server listening on http://localhost:${PORT}`);
});
