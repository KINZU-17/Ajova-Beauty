// SMS (Africa's Talking) & WhatsApp Cloud API reminder scaffold.

export async function sendBookingReminder({ channel = "sms", to, message }) {
  if (channel === "whatsapp") {
    if (!process.env.WA_PHONE_NUMBER_ID || !process.env.WA_ACCESS_TOKEN) {
      const err = new Error("WhatsApp Cloud API credentials are not configured in Server/.env.");
      err.statusCode = 503;
      throw err;
    }
    const res = await fetch(
      `https://graph.facebook.com/v21.0/${process.env.WA_PHONE_NUMBER_ID}/messages`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.WA_ACCESS_TOKEN}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          messaging_product: "whatsapp",
          to,
          type: "text",
          text: { body: message },
        }),
      },
    );
    const data = await res.json();
    if (!res.ok) throw new Error(data.error?.message || "WhatsApp reminder failed.");
    return data;
  }

  if (!process.env.AT_USERNAME || !process.env.AT_API_KEY) {
    const err = new Error("Africa's Talking SMS credentials are not configured in Server/.env.");
    err.statusCode = 503;
    throw err;
  }
  const body = new URLSearchParams({
    username: process.env.AT_USERNAME,
    to,
    message,
    ...(process.env.AT_SENDER_ID ? { from: process.env.AT_SENDER_ID } : {}),
  });
  const res = await fetch("https://api.africastalking.com/version1/messaging", {
    method: "POST",
    headers: {
      apiKey: process.env.AT_API_KEY,
      Accept: "application/json",
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body,
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "SMS reminder failed.");
  return data;
}
