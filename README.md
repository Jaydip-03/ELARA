<div align="center">

# E L A R A · H E R I T A G E

### *A considered journey, beginning here.*

An editorial global heritage and culturally immersive travel platform — pairing geographic storytelling with a transparent trip-request planner, bespoke **Journey Request Passes**, and **India** as its first complete destination collection.

<br />

[![Live Site](https://img.shields.io/badge/Live_Site-Netlify-14120E?style=for-the-badge&logo=netlify&logoColor=C4A47C)](https://elara-qs1q.netlify.app)
[![API Status](https://img.shields.io/badge/API-Render-14120E?style=for-the-badge&logo=render&logoColor=C4A47C)](https://elara-7uj0.onrender.com/api/health)
[![React](https://img.shields.io/badge/React-19-1C1B18?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-Strict-1C1B18?style=for-the-badge&logo=typescript&logoColor=3178C6)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-1C1B18?style=for-the-badge&logo=tailwindcss&logoColor=06B6D4)](https://tailwindcss.com/)
[![Express](https://img.shields.io/badge/Express-5-1C1B18?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-1C1B18?style=for-the-badge&logo=mongodb&logoColor=47A248)](https://www.mongodb.com/)

<br />

**[Explore Live Platform →](https://elara-qs1q.netlify.app)** · **[API Health Check →](https://elara-7uj0.onrender.com/api/health)**

</div>

---

<p align="center">
  <img src="client/public/images/destinations/rajasthan_hero.jpg" alt="ELARA Heritage — Curated Global Expeditions" width="100%" />
</p>

---

## Experience Highlights

| Capability | Description |
| :--- | :--- |
| **Global-First Heritage Atlas** | Explore **Asia**, **Africa**, **Europe & Mediterranean**, **The Americas**, and the **Indian Ocean** through interactive continent maps, regional previews, and thematic collections. |
| **Volume I — India (Complete)** | Deep editorial chapters across **Maratha Citadels**, **Rajasthan Grandeur**, **Kerala Backwaters**, **Varanasi & the Ganges**, and **Ladakh Monasteries** with Leaflet maps, itineraries, stay pairings, and archival lightboxes. |
| **5-Step Journey Planner** | Guided trip-request builder (`/book`) that clearly separates planning estimates from confirmed reservations and payments. |
| **Collector Journey Request Pass** | Immediately generates an obsidian-and-ivory **Journey Pass** (`JourneyPass`) after submission with **Print / Save as PDF** and **Download Pass (`.html`)** options, plus matching HTML email delivery. |
| **Server-Verified Invitation Codes** | Optional private invitation code check (`POST /api/bookings/validate-invite`) that marks invited guests on their Journey Pass, email dossier, and profile history. |
| **Traveler Account & History** | JWT-authenticated accounts (`/profile`) with saved preferences, request status filters, and anytime Journey Pass modal access. |

---

## System Architecture

```mermaid
flowchart LR
  U["Traveler Browser"] -->|"SPA (React 19 + Vite + Tailwind v4)"| N["Netlify CDN\nelara-qs1q.netlify.app"]
  N -->|"REST JSON (VITE_API_URL)"| R["Express 5 API (Node + TS)\nelara-7uj0.onrender.com"]
  R -->|"Mongoose 9"| M[("MongoDB Atlas")]
  R -->|"Nodemailer (SMTP / Preview)"| E["Email Journey Pass"]
```

---

## Key Application Routes

| Route | Experience |
| :--- | :--- |
| `/` | Video-led global hero, regional atlas, living themes, India launch chapter, approach, and journal |
| `/continent/:continentId` | Interactive continent map, editorial context, and country directory |
| `/country/:countryId` | Full country dossier for India; structured editorial preview for global destinations |
| `/destination/:destinationId` | Chapter dossier, Leaflet micro-map, gallery lightbox, itineraries, and stays |
| `/explore` | Filterable global atlas by region, theme, and search query |
| `/journal` | Cultural essays & field notes |
| `/about` · `/privacy` | Brand philosophy and privacy policy |
| `/book` | 5-step trip request planner + post-submission Journey Pass |
| `/profile` | Traveler account, preferences, and trip request history with Journey Pass modal |

---

## API Endpoints

| Method | Endpoint | Purpose |
| :--- | :--- | :--- |
| `GET` | `/api/health` | Service health check |
| `POST` | `/api/auth/register` | Create traveler account |
| `POST` | `/api/auth/login` | Sign in and receive JWT |
| `GET` | `/api/auth/profile` | Fetch authenticated traveler profile |
| `PUT` | `/api/auth/profile` | Update traveler preferences |
| `POST` | `/api/bookings` | Submit trip request & dispatch Journey Pass email |
| `POST` | `/api/bookings/validate-invite` | Validate private invitation code |
| `GET` | `/api/bookings/user/my-bookings` | Fetch authenticated traveler's trip requests |
| `GET` | `/api/destinations` | List heritage destinations |

---

## Tech Stack

- **Frontend (`client/`):** React 19, TypeScript, Vite 8, Tailwind CSS v4, Motion (`motion/react`), Lenis, React Router v7, Leaflet, `react-simple-maps`, `d3-geo`, `topojson-client`, `world-atlas`, `oxlint`
- **Backend (`server/`):** Node.js, Express 5, TypeScript (`tsx`), MongoDB & Mongoose 9, Zod, JWT (`jsonwebtoken`), `bcryptjs`, `nodemailer`
- **Hosting:** Netlify (`client/`) + Render (`server/`) + MongoDB Atlas

---

## Local Development

### 1. Clone the repository
```bash
git clone https://github.com/Jaydip-03/ELARA.git
cd ELARA
```

### 2. Backend (`server/`)
```bash
cd server
npm install
```

Create `server/.env` (excluded from Git):
```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
CLIENT_URL=http://localhost:5173

# Optional: Comma-separated private invitation codes
INVITATION_CODES=YOUR-INVITE-CODE

# Optional: SMTP credentials (falls back to preview mode if omitted)
SMTP_SERVICE=gmail
SMTP_USER=your_email@example.com
SMTP_PASS=your_app_password
```

Run the backend:
```bash
npm run seed   # optional: seeds destinations & demo user
npm run dev    # starts Express with tsx watch
```

### 3. Frontend (`client/`)
Open a second terminal:
```bash
cd client
npm install
npm run dev
```

Open `http://localhost:5173`. *(Leave `VITE_API_URL` unset locally to use the Vite `/api` proxy, or set it in `client/.env` for a remote API.)*

---

## Repository Structure

```text
ELARA/
├── netlify.toml             # Netlify build & SPA redirect config
├── client/                  # React 19 + Vite + Tailwind CSS v4 frontend
│   ├── public/              # Static destination photography, maps, _redirects
│   └── src/
│       ├── components/      # Navbar, Footer, AuthModal, JourneyPass, homepage sections
│       ├── context/         # AuthContext
│       ├── data/            # Continents, countries, India chapters, field notes
│       └── pages/           # Home, Continent, Country, Destination, Explore, Journal, Book, Profile
└── server/                  # Express 5 + TypeScript + Mongoose backend
    └── src/
        ├── controllers/     # Auth, booking, and destination handlers
        ├── models/          # User, Booking, Country, Destination schemas
        ├── routes/          # API routes
        └── services/        # HTML Journey Pass email dispatcher
```

---

<div align="center">

Built by **Jaydip Desale**

[![X](https://img.shields.io/badge/X-@Desale__Jay27-14120E?style=flat-square&logo=x&logoColor=white)](https://x.com/Desale_Jay27)
[![YouTube](https://img.shields.io/badge/YouTube-@jayvlogz7-14120E?style=flat-square&logo=youtube&logoColor=FF0000)](http://www.youtube.com/@jayvlogz7)
[![Instagram](https://img.shields.io/badge/Instagram-@jayyy____03_____-14120E?style=flat-square&logo=instagram&logoColor=E4405F)](https://www.instagram.com/jayyy__03___/)

</div>
