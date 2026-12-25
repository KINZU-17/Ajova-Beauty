const API_BASE = (import.meta.env.VITE_API_URL || "").replace(/\/$/, "");

export const hasApi = Boolean(API_BASE);

async function request(path, options = {}) {
  if (!API_BASE) throw new Error("Backend API URL (VITE_API_URL) is not configured.");
  const headers = {
    "Content-Type": "application/json",
    ...(options.headers || {}),
  };
  const response = await fetch(`${API_BASE}${path}`, { ...options, headers });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.error || `Request failed (${response.status})`);
  }
  return data;
}

export function fetchServices(branch) {
  if (!API_BASE) {
    return Promise.resolve({ groups: [], mock: true });
  }
  const qs = branch ? `?branch=${encodeURIComponent(branch)}` : "";
  return request(`/api/services${qs}`);
}

export function fetchSlots(branch, date) {
  if (!API_BASE) {
    return Promise.resolve({ branchId: branch, date, bookedTimes: [], mock: true });
  }
  return request(`/api/slots?branch=${encodeURIComponent(branch)}&date=${encodeURIComponent(date)}`);
}

export function createBooking(payload) {
  if (!API_BASE) {
    return Promise.resolve({
      mock: true,
      booking: {
        ref: `AJV-${Math.random().toString(36).slice(2, 6).toUpperCase()}`,
        name: payload.name,
        branchId: payload.branchId,
        date: payload.date,
        time: payload.time,
        status: "pending",
      },
    });
  }
  return request("/api/bookings", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function fetchAdminBookings(adminKey, params = {}) {
  const search = new URLSearchParams(params).toString();
  return request(`/api/bookings${search ? `?${search}` : ""}`, {
    headers: { "x-admin-key": adminKey },
  });
}

export function updateAdminBooking(adminKey, id, patch) {
  return request(`/api/bookings/${encodeURIComponent(id)}`, {
    method: "PATCH",
    headers: { "x-admin-key": adminKey },
    body: JSON.stringify(patch),
  });
}

export function updateAdminService(adminKey, id, patch) {
  return request(`/api/services/${encodeURIComponent(id)}`, {
    method: "PATCH",
    headers: { "x-admin-key": adminKey },
    body: JSON.stringify(patch),
  });
}

export function triggerMpesaDeposit(bookingId, phone) {
  return request("/api/payments/mpesa/stk-push", {
    method: "POST",
    body: JSON.stringify({ bookingId, phone }),
  });
}
