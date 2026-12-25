# Ajova Beauty Server

Python/Flask REST API for **Ajova Beauty Studio**.

## Quick Start

```bash
cd Server
cp .env.example .env
# Edit ADMIN_API_KEY in .env
pipenv install
pipenv run python app.py
```

To connect the frontend (`Client/`), create `Client/.env`:

```env
VITE_API_URL=http://localhost:4000
```

Then restart `cd Client && npm run dev`. The booking card automatically enables live slot conflict checking and online reservation, and `#admin` opens the Staff Admin dashboard.

## API Endpoints

| Method | Path | Auth | Description |
| --- | --- | --- | --- |
| `GET` | `/api/health` | Public | Server & M-Pesa config health check |
| `GET` | `/api/branches` | Public | All 3 Syokimau branches & phone routing |
| `GET` | `/api/services?branch=` | Public | Service catalog (filterable by branch) |
| `PATCH` | `/api/services/:id` | `x-admin-key` | Update KES price, duration, name, detail |
| `GET` | `/api/staff?branch=` | Public | Branch staff list |
| `GET` | `/api/slots?branch=&date=` | Public | Booked times for live double-booking prevention |
| `POST` | `/api/bookings` | Public | Create booking request (`AJV-XXXX`) + WhatsApp link |
| `GET` | `/api/bookings` | `x-admin-key` | List bookings (`?branch=&status=&date=`) |
| `PATCH` | `/api/bookings/:id` | `x-admin-key` | Update booking status or deposit status |
| `POST` | `/api/payments/mpesa/stk-push` | Public | Trigger M-Pesa Daraja STK Push deposit |
| `POST` | `/api/payments/mpesa/callback` | Safaricom webhook | Marks booking deposit `paid` / `unpaid` |
| `POST` | `/api/reminders/send` | `x-admin-key` | Send SMS (Africa's Talking) or WhatsApp reminder |

## Storage

By default, data persists atomically to `Server/data/db.json` (git-ignored) and auto-seeds from `seed.py`. For production, replace `store.py`'s JSON persistence with a database.

## Integrations

M-Pesa and reminder provider modules are present as configuration-aware scaffolds; provider request implementations must be completed with the correct Daraja/Africa's Talking/WhatsApp credentials and APIs.
