# Ajova Beauty Studio

Web platform for **Ajova Beauty Studio** across Syokimau, Kenya — **Ajova Barber**, **Ajova Salon**, and **Ajova Studio**.

## Project Structure

- `Client/` — Standalone **React 19 + Vite 6 + Tailwind CSS v4** frontend in pure `.jsx` / `.js` (no TypeScript).
- `Server/` — Reserved for the backend phase.
- `ajova-beauty-react-jsx.zip` — Ready-to-download standalone archive of `Client/`.

## Run the Frontend

```bash
cd Client
npm install
npm run dev
```

Build for production:

```bash
cd Client
npm run build
npm run preview
```

## Branches & Contact Details

| Branch | Location | Coordinates | Phone / WhatsApp |
| --- | --- | --- | --- |
| **Ajova Barber** | Mwananchi Rd, Syokimau | `-1.3626019, 36.9223147` | `0756 527 752` (`+254756527752`) |
| **Ajova Salon** | Mwananchi Rd, Syokimau | `-1.3626019, 36.9223147` | `0756 527 752` (`+254756527752`) |
| **Ajova Studio** | Katani Rd, Syokimau | `-1.3728251, 36.9347159` | `0184 604 177` (`+254184604177`) |

Opening hours: `8.30 am – 9.00 pm` (Africa/Nairobi).

## Pre-Launch Checklist

- [ ] Confirm the Katani Rd map pin (`https://maps.app.goo.gl/uAAYmwAapcdnqdnP9` — currently listed on Google as *The Pitstop Car Wash*).
- [ ] Confirm both lines (`0756 527 752` and `0184 604 177`) have WhatsApp enabled.
- [ ] Add real service prices (`price`, integer KES) and durations (`duration`, minutes) in `Client/src/lib/ajova.js` — running totals render automatically once filled in.
- [ ] Swap editorial portraits in `Client/public/media/` with real branch and client work photos as available.
- [ ] Set up Google Business Profiles for all 3 branches and connect a custom domain (e.g. `ajova.co.ke`).
- [ ] Add real client reviews once live.

## Backend Phase Roadmap (`Server/`)

- Live booking slots per branch and staff member.
- M-Pesa Daraja STK Push deposits on booking.
- Automated SMS / WhatsApp appointment reminders.
- Admin dashboard to manage services, prices, photos, and bookings.
