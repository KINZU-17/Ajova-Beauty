# Ajova Beauty Studio

> **Beauty, in every detail.**

**Ajova Beauty Studio** is a multi-branch grooming, beauty, and self-expression destination in **Syokimau, Kenya**. Built as three distinct doors under one brand identity, Ajova brings together a precision barber shop, a hair salon, and a full-service studio offering nails, lashes, brows, skin care, tattoos, piercings, dreadlocks, hair, and barbering.

---

## Three Doors in Syokimau

| Branch | Focus | Road | Google Maps Pin | Coordinates | Phone / WhatsApp |
| --- | --- | --- | --- | --- | --- |
| **Ajova Barber** | Precision cuts, skin fades, beards & line-ups | Mwananchi Rd, Syokimau | [Open pin](https://maps.app.goo.gl/Dfetc44GbRxnXczT8) | `-1.3626019, 36.9223147` | `0756 527 752` (`+254756527752`) |
| **Ajova Salon** | Wash, blow-dry, braiding, hair treatments & styling | Mwananchi Rd, Syokimau | [Open pin](https://maps.app.goo.gl/Dfetc44GbRxnXczT8) | `-1.3626019, 36.9223147` | `0756 527 752` (`+254756527752`) |
| **Ajova Studio** | Full edit — nails, lashes, skin, ink, piercings, locs, hair & barber | Katani Rd, Syokimau | [Open pin](https://maps.app.goo.gl/uAAYmwAapcdnqdnP9) | `-1.3728251, 36.9347159` | `0184 604 177` (`+254184604177`) |

- **Opening hours:** `8.30 am – 9.00 pm` daily (evaluated live against `Africa/Nairobi` time).
- **Phone routing:** Ajova Barber and Ajova Salon share the **Mwananchi Rd** line (`0756 527 752`). Ajova Studio uses its own **Katani Rd** line (`0184 604 177`). Calls and WhatsApp booking requests automatically route to the selected branch.

---

## Service Menu

### 1. Nails and extensions *(The nail edit)*
- **Manicure** — Groomed nails and cuticles, finished your way.
- **Pedicure** — A considered refresh for feet and toes.
- **Acrylic** — Structured length with your preferred shape.
- **Gumgel** — Sculpted extensions with a tailored finish.
- **Nail art** — From subtle accents to a full statement set.

### 2. Lashes and brows *(The eye edit)*
- **Eyelash extensions** — From soft and fluttery to a fuller finish.
- **Lash refill** — Ask your artist when to return and how to keep the look.
- **Eyebrow microshading** — Shape and tone, discussed in consultation.

### 3. Skin and body art *(Skin and self-expression)*
- **Skincare facial** — A skin ritual chosen after a short consultation.
- **Temporary tattoo** — Try a new detail with a non-permanent design.
- **Permanent tattoo** — Design and placement planned with your artist (consultation recommended).

### 4. Piercings and dreadlocks *(Individual expression)*
- **Ear piercing** — Placement, jewellery, and care talked through before you begin.
- **Body piercing** — Ask about age, ID, suitability, and healing before booking.
- **Dreadlocks** — Speak with the studio about starting or maintaining your locs.

### 5. Hair salon *(Ajova Salon)*
- **Wash and blow-dry** — A clean wash and a finish that holds.
- **Braiding** — Tell us the style you want and how long you can stay.
- **Hair treatment** — Care chosen for what your hair needs that day.
- **Styling** — Set, finish, or an occasion look.

### 6. Barber *(Ajova Barber)*
- **Haircut** — Clean fade, shape, and finish.
- **Beard trim** — Lined, even, and tidy.
- **Shave** — A close, considered shave.
- **Line-up** — Edges cleaned with precision.

### Signature Package: The Ajova Trio
- **Manicure + Pedicure + Lash refill** at **Ajova Studio (Katani Rd)**.
- One-tap button adds all three services and scrolls straight to the booking request card. Call `0184 604 177` for package pricing.

> **Pricing & durations:** All services in `Client/src/lib/ajova.js` have optional `price` (KES integer) and `duration` (minutes) fields set to `null` until Ajova confirms final figures. Once populated, prices, durations, and a running total automatically appear on service cards, the booking summary, the sticky bottom bar, and the WhatsApp message.

---

## Brand & Design System

Ajova's visual language pairs editorial luxury typography with modern frosted **glassmorphism**:

- **Palette (`oklch` design tokens in `Client/src/styles.css`):**
  - `--ink` (`oklch(15% 0.057 303)`) — Deep plum/aubergine anchor
  - `--pearl` (`oklch(94.5% 0.018 302)`) — Soft lavender-tinted light surface
  - `--paper` (`oklch(98.5% 0.008 300)`) — Warm off-white canvas
  - `--amethyst` (`oklch(73% 0.088 305)`) — Signature lilac-amethyst accent
- **Typography:**
  - Display headings: **Cormorant Garamond**
  - Body & UI: **Montserrat**
- **Glassmorphism surfaces:**
  - Layered deep-plum and soft-lavender radial ambient backdrops behind dark and light sections so `backdrop-filter: blur()` creates subtle depth.
  - Frosted glass applied to the sticky header, arched branch selector panels, service cards, lookbook cards, dark booking card, Ajova Trio card, care accordion, branch location cards, sticky booking bar, and lightbox dialog.
  - Includes `@supports` fallbacks for browsers without `backdrop-filter` and respects `prefers-reduced-motion`.

---

## Website Features

- **Three-door branch picker** — Switching between Barber, Salon, and Studio dynamically filters the service menu, map embed, directions link, and phone/WhatsApp destination.
- **Live open/closed status** — Computed against real `Africa/Nairobi` time (updates every minute).
- **WhatsApp booking composer** — Builds a structured booking message (branch, services, reference look, optional total/duration, name, date, time, note) with validation (blocks empty name, empty services, or past times today).
- **Copy message fallback** — Lets desktop visitors copy the formatted booking request to their clipboard.
- **Saved draft persistence** — Keeps branch choice, selected services, looks, name, date, time, note, and announcement dismissal in `localStorage`.
- **Sticky bottom booking bar** — Appears when the booking card is scrolled out of view and tracks the active branch, phone line, and selected service count.
- **Interactive lookbook** — Horizontal snap carousel of 9 editorial looks; tapping any look attaches it and automatically pairs the matching service and door.
- **Photo-only gallery** — Clean photography only (no posters, standees, booklet pages, or social graphics) with category filters (`All`, `Nails`, `Barber`, `Hair`, `Lashes & Skin`, `Ink & Locs`) and a keyboard-navigable lightbox (`ArrowLeft`, `ArrowRight`, `Escape`).
- **Aftercare guide** — Expandable accordion covering **Nails**, **Lashes**, **Skin**, **Hair & braids**, **Cuts & beards**, and **Tattoos and piercings**.
- **Embedded maps & directions** — Interactive Google Maps iframe for the active branch plus direct turn-by-turn Google Maps links.
- **SEO & social sharing** — Meta description, `theme-color`, Open Graph tags, Twitter card, and a custom brand preview card (`Client/public/og.jpg`).

---

## Tech Stack & Project Structure

| Layer | Technology |
| --- | --- |
| Frontend | **React 19** (`.jsx` / `.js`, no TypeScript) |
| Build tool | **Vite 6** |
| Styling | **Tailwind CSS v4** (`@tailwindcss/vite`) |
| Icons | **Lucide React** |
| Backend | `Server/` (planned next phase) |

```text
Ajova-Beauty/
├── Client/                         # Standalone React + Vite + Tailwind v4 frontend
│   ├── index.html                  # SEO, Open Graph tags, Google Fonts
│   ├── package.json
│   ├── vite.config.js
│   ├── .gitignore
│   ├── README.md
│   ├── public/
│   │   ├── ajova-mark.svg
│   │   ├── favicon.ico
│   │   ├── og.jpg                  # Social / WhatsApp link preview image
│   │   ├── robots.txt
│   │   └── media/                  # 9 service photos (incl. barber.jpg & salon.jpg)
│   └── src/
│       ├── main.jsx                # React 19 root mount
│       ├── App.jsx                 # Renders <HomePage />
│       ├── styles.css              # Tailwind v4 + Ajova tokens + glassmorphism utilities
│       ├── pages/
│       │   ├── HomePage.jsx        # Page state orchestration & section layout
│       │   └── AdminPage.jsx       # Staff admin view (#admin) for bookings & pricing
│       ├── components/
│       │   ├── AnnouncementBanner.jsx
│       │   ├── Header.jsx          # Sticky glass header + logo + mobile toggle
│       │   ├── Navbar.jsx          # Desktop & mobile navigation links
│       │   ├── HeroSection.jsx     # Hero + 3-door branch picker
│       │   ├── ServicesSection.jsx # Service edit with search & category filters
│       │   ├── ServiceCard.jsx     # Glassmorphic service group card
│       │   ├── BookingCard.jsx     # WhatsApp booking, quick dates, artist & API hook
│       │   ├── LookbookSection.jsx # Lookbook reference carousel
│       │   ├── StudioSection.jsx   # Studio feature + Ajova Trio card
│       │   ├── CareSection.jsx     # Aftercare accordion
│       │   ├── FaqSection.jsx      # FAQ & policies accordion
│       │   ├── ReviewsSection.jsx  # Real reviews section (hidden until populated)
│       │   ├── GallerySection.jsx  # Photo-only gallery with category filters
│       │   ├── LightboxDialog.jsx  # Full-size photo modal + keyboard nav
│       │   ├── VisitSection.jsx    # Branch cards + embedded Google Map
│       │   ├── Footer.jsx          # Addresses, phones, socials & admin link
│       │   ├── StickyBookingBar.jsx# Floating bottom bar on scroll
│       │   └── WhatsAppBubble.jsx  # Floating WhatsApp concierge bubble
│       └── lib/
│           ├── ajova.js            # Branches, pins, phones, services, FAQs & helpers
│           └── api.js              # Optional backend client (VITE_API_URL)
├── Server/                         # Node.js + Express REST API (bookings, slots, admin, M-Pesa & reminders)
│   ├── README.md
│   ├── .env.example
│   ├── package.json
│   └── src/
│       ├── index.js                # Express routes & auth middleware
│       ├── store.js                # Atomic JSON persistence (swappable to SQL/Postgres)
│       ├── data/seed.js            # Branches, services & hours seed
│       └── integrations/
│           ├── mpesa.js            # M-Pesa Daraja STK Push scaffold
│           └── reminders.js        # Africa's Talking SMS & WhatsApp Cloud scaffold
├── ajova-beauty-react-jsx.zip      # Ready-to-share standalone archive matching Client/
├── LICENSE                         # MIT License
├── workflow.md                     # Branch workflow (main / Dev)
└── README.md
```

---

## Getting Started

```bash
cd Client
npm install
npm run dev
```

Build and preview production output:

```bash
cd Client
npm run build
npm run preview
```

### Optional Frontend Packages

The current frontend runs with everything already in `Client/package.json` (`react`, `react-dom`, `lucide-react`, `vite`, `@vitejs/plugin-react`, `tailwindcss`, `@tailwindcss/vite`). Optional additions as the project grows:

- **Code quality (now):** `eslint`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`, `prettier`, `prettier-plugin-tailwindcss`
- **Self-hosted fonts (optional):** `@fontsource/cormorant-garamond`, `@fontsource/montserrat` (faster, offline-safe loading without external Google Fonts requests)
- **When connecting `Server/` / adding pages:** `react-router-dom` (multi-page/admin routes), `@tanstack/react-query` (live availability & booking data), `sonner` (API toast notifications), `framer-motion` (optional extra scroll/transition motion)

---

## Pre-Launch Checklist

- [ ] Confirm the Katani Rd Google Maps pin (`https://maps.app.goo.gl/uAAYmwAapcdnqdnP9`, currently listed as *The Pitstop Car Wash*).
- [ ] Confirm WhatsApp is active on both `0756 527 752` and `0184 604 177`.
- [ ] Confirm opening hours for all three branches.
- [ ] Fill in real service prices (`price`) and durations (`duration`) in `Client/src/lib/ajova.js`.
- [ ] Replace editorial portraits in `Client/public/media/` with real shop and client photography as it becomes available.
- [ ] Set up Google Business Profiles for Ajova Barber, Ajova Salon, and Ajova Studio.
- [ ] Publish on a custom domain (e.g. `ajova.co.ke`) and add real client reviews once live.

## Backend Phase Roadmap (`Server/`)

- Live appointment slots per branch and staff member.
- M-Pesa Daraja STK Push deposits on booking to reduce no-shows.
- Automated SMS / WhatsApp appointment reminders.
- Admin dashboard to manage services, prices, photos, and bookings.

---

## Branch Workflow & License

- Development happens on **`Dev`**; production releases are merged into **`main`** (see [workflow.md](workflow.md)).
- Licensed under the **MIT License** (see [LICENSE](LICENSE)).
