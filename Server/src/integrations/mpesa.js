// M-Pesa Daraja STK Push scaffold.
// Reads credentials from Server/.env — returns a clear setup message when unconfigured.

export function isMpesaConfigured() {
  return Boolean(
    process.env.DARAJA_CONSUMER_KEY &&
      process.env.DARAJA_CONSUMER_SECRET &&
      process.env.DARAJA_SHORTCODE &&
      process.env.DARAJA_PASSKEY &&
      process.env.DARAJA_CALLBACK_URL,
  );
}

function normalizeKenyanPhone(input) {
  const digits = String(input || "").replace(/\D/g, "");
  if (digits.startsWith("254") && digits.length === 12) return digits;
  if (digits.startsWith("0") && digits.length === 10) return `254${digits.slice(1)}`;
  if (digits.length === 9) return `254${digits}`;
  throw new Error("Enter a valid Kenyan M-Pesa number (e.g. 0756527752).");
}

function darajaBaseUrl() {
  return process.env.DARAJA_ENV === "production"
    ? "https://api.safaricom.co.ke"
    : "https://sandbox.safaricom.co.ke";
}

function timestampNow() {
  const now = new Date();
  const pad = (n) => String(n).padStart(2, "0");
  return `${now.getUTCFullYear()}${pad(now.getUTCMonth() + 1)}${pad(now.getUTCDate())}${pad(now.getUTCHours())}${pad(now.getUTCMinutes())}${pad(now.getUTCSeconds())}`;
}

async function getAccessToken() {
  const auth = Buffer.from(`${process.env.DARAJA_CONSUMER_KEY}:${process.env.DARAJA_CONSUMER_SECRET}`).toString("base64");
  const res = await fetch(`${darajaBaseUrl()}/oauth/v1/generate?grant_type=client_credentials`, {
    headers: { Authorization: `Basic ${auth}` },
  });
  const data = await res.json();
  if (!res.ok || !data.access_token) {
    throw new Error(data.errorMessage || "Failed to authenticate with M-Pesa Daraja.");
  }
  return data.access_token;
}

export async function initiateStkPush({ phone, amount, accountReference, description }) {
  if (!isMpesaConfigured()) {
    const err = new Error("M-Pesa Daraja credentials are not configured yet in Server/.env.");
    err.statusCode = 503;
    throw err;
  }

  const normalizedPhone = normalizeKenyanPhone(phone);
  const roundedAmount = Math.max(1, Math.round(Number(amount)));
  const timestamp = timestampNow();
  const password = Buffer.from(
    `${process.env.DARAJA_SHORTCODE}${process.env.DARAJA_PASSKEY}${timestamp}`,
  ).toString("base64");
  const token = await getAccessToken();

  const res = await fetch(`${darajaBaseUrl()}/mpesa/stkpush/v1/processrequest`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      BusinessShortCode: process.env.DARAJA_SHORTCODE,
      Password: password,
      Timestamp: timestamp,
      TransactionType: "CustomerPayBillOnline",
      Amount: roundedAmount,
      PartyA: normalizedPhone,
      PartyB: process.env.DARAJA_SHORTCODE,
      PhoneNumber: normalizedPhone,
      CallBackURL: process.env.DARAJA_CALLBACK_URL,
      AccountReference: accountReference,
      TransactionDesc: description,
    }),
  });

  const data = await res.json();
  if (!res.ok || data.ResponseCode !== "0") {
    throw new Error(data.errorMessage || data.ResponseDescription || "STK Push request failed.");
  }
  return data;
}
