# ELARA · Heritage

> **A considered journey, beginning here.**
> An editorial, global heritage and culturally immersive travel platform—built with a global-first atlas and featuring **India** as its first complete destination collection.

<!-- Live Deployment Link (add after deploying)
**Live Demo:** [Coming Soon]()
-->

---

## Overview

**ELARA** pairs calm, editorial storytelling with interactive geographic discovery and a transparent trip-request workflow:

- **Global-First Discovery:** Explore 5 world regions (Asia, Africa, Europe & Mediterranean, The Americas, and the Indian Ocean) through interactive continent atlases, country previews, and curated thematic collections.
- **Volume I — India (Complete Collection):** Deep editorial chapters across five Indian realms—Maratha Citadels, Rajasthan Grandeur, Kerala Backwaters, Varanasi & the Ganges, and Ladakh Monasteries—with interactive Leaflet maps, itineraries, stay pairings, and archival photography.
- **5-Step Journey Planner & Bespoke Journey Pass:** Guided trip-request builder (`/book`) that separates planning estimates from live payment/reservations, generates a printable/downloadable **Journey Request Pass** (`JourneyPass`) immediately on submission, and dispatches a matching HTML pass receipt via email.
- **Server-Verified Private Invitation Codes:** Optional invitation code validation at checkout (`POST /api/bookings/validate-invite`) to mark invited guests on their Journey Pass, email receipt, and profile history.
- **Traveler Account & Trip History:** JWT-authenticated traveler accounts (`/profile`) with saved preferences, request filtering, and one-click access to each request's Journey Pass.

---

## Tech Stack

### Frontend (`client/`)
- **Framework:** React 19, TypeScript, Vite 8
- **Styling & Motion:** Tailwind CSS v4, Motion (`motion/react`), Lenis smooth scrolling
- **Routing & Maps:** React Router v7, Leaflet, `react-simple-maps`, `d3-geo`, `topojson-client`, `world-atlas`
- **Linting:** `oxlint`

### Backend (`server/`)
- **Runtime & Framework:** Node.js, Express 5, TypeScript (`tsx`)
- **Database & Validation:** MongoDB + Mongoose 9, Zod
- **Auth & Mail:** JWT (`jsonwebtoken`), `bcryptjs`, `nodemailer` (SMTP with Ethereal/local preview fallback)

---

## Project Structure

```text
travel-heritage/
├── client/                  # React + Vite frontend
│   ├── public/              # Static images, maps, and icons
│   └── src/
│       ├── api/             # API helpers
│       ├── components/      # Navbar, Footer, AuthModal, JourneyPass, page sections
│       ├── config/          # API base URL & development status config
│       ├── context/         # AuthContext
│       ├── data/            # Continents, countries, India destinations, field notes
│       ├── pages/           # Home, Continent, Country, Destination, Explore, Journal, About, Privacy, Book, Profile
│       └── routes/          # AppRoutes
└── server/                  # Express + MongoDB backend
    └── src/
        ├── config/          # Database connection
        ├── controllers/     # Auth, booking, and destination controllers
        ├── middleware/      # JWT authentication middleware
        ├── models/          # User, Booking, Country, Destination schemas
        ├── routes/          # API route definitions
        ├── services/        # Email receipt & Journey Pass HTML generator
        └── validators/      # Zod request validators
```

---

## Key Routes

| Route | Purpose |
| :--- | :--- |
| `/` | Video-led global hero, regional atlas, themes, India launch chapter, approach, and journal |
| `/continent/:continentId` | Interactive continent map, regional context, and country directory |
| `/country/:countryId` | Full country guide for India; structured editorial preview for other countries |
| `/destination/:destinationId` | Deep destination dossier, map, gallery lightbox, itineraries, and stays |
| `/explore` | Filterable global atlas by region, theme, and search query |
| `/journal` | Cultural essays & field notes |
| `/about` & `/privacy` | Brand overview and privacy policy |
| `/book` | 5-step trip request planner + post-submission Journey Pass |
| `/profile` | Traveler account, preferences, and trip request history with Journey Pass modal |

---

## Local Setup

### 1. Clone the repository
```bash
git clone https://github.com/Jaydip-03/ELARA.git
cd ELARA
```

### 2. Configure and start the Backend (`server/`)
```bash
cd server
npm install
```

Create a `server/.env` file (never commit `.env` to Git):
```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret

# Optional: Comma-separated private invitation codes
INVITATION_CODES=YOUR-INVITE-CODE

# Optional: SMTP credentials for live email delivery (falls back to preview mode if omitted)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=your_email@example.com
SMTP_PASS=your_app_password
```

Optional database seed & start dev server:
```bash
npm run seed   # optional: seeds destinations & demo user
npm run dev    # runs tsx watch src/server.ts
```

### 3. Configure and start the Frontend (`client/`)
Open a new terminal:
```bash
cd client
npm install
```

Optionally copy `client/.env.example` to `client/.env` if pointing to a remote backend (leave empty in local dev to use Vite's proxy):
```bash
cp .env.example .env
```

Start the Vite dev server:
```bash
npm run dev
```

Open `http://localhost:5173` in your browser.

---

## Scripts

### `client/`
- `npm run dev` — Start Vite development server
- `npm run lint` — Run `oxlint`
- `npm run build` — Type-check (`tsc -b`) and build production bundle (`vite build`)
- `npm run preview` — Preview production build locally

### `server/`
- `npm run dev` — Start Express server with `tsx watch`
- `npm run build` — Compile TypeScript (`tsc`)
- `npm start` — Run compiled server (`node dist/server.js`)
- `npm run seed` — Run database seed script (`tsx src/seed.ts`)

---

## Author

Built by **Jaydip Desale** — [X (@Desale_Jay27)](https://x.com/Desale_Jay27) · [YouTube (@jayvlogz7)](http://www.youtube.com/@jayvlogz7) · [Instagram (@jayyy__03___)](https://www.instagram.com/jayyy__03___/)
