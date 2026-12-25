# Ajova Beauty Studio (React + Tailwind CSS v4 + JSX)

Standalone frontend build for **Ajova Beauty Studio** across Syokimau, Kenya — built with React 19, Vite, and Tailwind CSS v4 in pure `.jsx` / `.js` (no TypeScript).

## Getting Started

```bash
npm install
npm run dev
```

To create a production build:

```bash
npm run build
npm run preview
```

## Door selector

The original branch cards remain in place. Each card uses a glassmorphic 3D door leaf that opens on hover, keyboard focus, or tap and updates the active branch.

## Routes and PWA

The frontend uses React routes for `/`, `/book`, `/services`, `/lookbook`, `/visit`, and `/admin/*`. Legacy `#admin` links redirect to `/admin`. Production builds register `/sw.js` and include `manifest.webmanifest`; static hosts must rewrite unknown routes to `index.html`.

## Branch Details Configured

| Branch           | Location               | Coordinates              | Phone / WhatsApp                 |
| ---------------- | ---------------------- | ------------------------ | -------------------------------- |
| **Ajova Barber** | Mwananchi Rd, Syokimau | `-1.3626019, 36.9223147` | `0756 527 752` (`+254756527752`) |
| **Ajova Salon**  | Mwananchi Rd, Syokimau | `-1.3626019, 36.9223147` | `0756 527 752` (`+254756527752`) |
| **Ajova Studio** | Katani Rd, Syokimau    | `-1.3728251, 36.9347159` | `0184 604 177` (`+254184604177`) |

> **Pre-launch note:** Confirm the Katani Rd map pin (`https://maps.app.goo.gl/uAAYmwAapcdnqdnP9`, currently listed by Google as _The Pitstop Car Wash_), verify that both lines have WhatsApp enabled, and replace placeholder gallery portraits with real branch photography once available.

## Adding Prices & Durations

In `src/lib/ajova.js`, every service item includes optional `price` (KES integer) and `duration` (minutes) fields set to `null`. When real figures are entered, prices, durations, and a running total automatically appear on service cards, in the booking summary, in the sticky booking bar, and in the WhatsApp message.

## Ready for Backend Phase

When you add the backend (`Server/`), natural next integrations are:

- Live slot availability per branch & staff member (replace or augment the WhatsApp request flow)
- M-Pesa Daraja STK Push deposits on booking
- Automated SMS / WhatsApp appointment reminders
- Admin dashboard for services, prices, photos, and bookings
