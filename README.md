# QAREEB (قريب)

> **Your everyday services, closer.**  
> **خدماتك ومعلوماتك، أقرب ليك.**

QAREEB is an independent Moroccan digital services and administrative procedure companion built with Next.js (App Router), React, TypeScript, and Tailwind CSS. It helps citizens, students, families, job seekers, and entrepreneurs understand administrative procedures, organize personal document checklists, save bookmarks, schedule reminders, and navigate directly to official Moroccan public portals.

> **Disclaimer:** QAREEB is an **independent informational platform** and is NOT an official Moroccan government application. Always verify final requirements, fees, and timelines on official portals (`service-public.ma`, `maroc.ma`, `cnie.ma`, `passeport.ma`, `watiqa.ma`, etc.).

## Tech Stack

- **Frontend:** Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4
- **Icons & Validation:** Lucide React, Zod
- **Typography:** Cairo (Arabic RTL) and Inter (French / English LTR)
- **Persistence & Auth:**
  - Out-of-the-box local JSON store (`.data/qareeb-db.json`) with `scrypt` password hashing and HMAC-SHA256 signed `HttpOnly` session cookies (clearly labeled **Demo Mode**).
  - Ready-to-use PostgreSQL schema with Row Level Security (RLS) in [`supabase/schema.sql`](./supabase/schema.sql).
- **AI Integration:** Server-side `/api/assistant` endpoint supporting OpenAI-compatible providers when `AI_API_KEY` is configured, with an honest local directory search fallback when unset.

## Getting Started

```bash
cd qareeb
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000`.

### Demo Accounts (Local Demo Mode Only)

- **Standard User:** `demo@qareeb.ma` / `DemoQareeb2026!`
- **Administrator:** `admin@qareeb.ma` / `AdminQareeb2026!`

> Do not use demo credentials in production. Configure `SESSION_SECRET` and connect Supabase Auth before public deployment.

## Environment Variables

See [`.env.example`](./.env.example):

- `NEXT_PUBLIC_APP_URL` — Public site URL (used in sitemap and robots.txt)
- `SESSION_SECRET` — Long random string for HMAC session cookie signing
- `NEXT_PUBLIC_SUPABASE_URL` / `NEXT_PUBLIC_SUPABASE_ANON_KEY` / `SUPABASE_SERVICE_ROLE_KEY` — Optional Supabase PostgreSQL & Auth configuration
- `AI_API_KEY` / `AI_MODEL` / `AI_BASE_URL` — Optional OpenAI-compatible AI provider configuration

## Available Scripts

- `npm run dev` — Start development server
- `npm run build` — Build for production
- `npm start` — Run production server
- `npm run lint` — Run ESLint

## Routes Implemented

- **Public:** `/`, `/about`, `/features`, `/procedures`, `/procedures/[slug]`, `/categories`, `/faq`, `/contact`, `/privacy`, `/terms`, `/login`, `/register`, `/forgot-password`
- **Authenticated User Dashboard:** `/dashboard`, `/dashboard/procedures`, `/dashboard/saved`, `/dashboard/checklist`, `/dashboard/reminders`, `/dashboard/assistant`, `/dashboard/profile`, `/dashboard/settings`
- **Protected Admin Panel:** `/admin`, `/admin/procedures`, `/admin/categories`, `/admin/users`, `/admin/reports`, `/admin/settings`
- **SEO & System:** `/sitemap.xml`, `/robots.txt`, custom `not-found.tsx`, `error.tsx`, and SVG favicon

## Current Limitations

- External email delivery for password resets is not configured in local demo mode.
- Supabase PostgreSQL client wiring is ready via `supabase/schema.sql`, while local mode uses `.data/qareeb-db.json` for zero-config persistence.
- Live LLM responses require setting `AI_API_KEY`; without it, `/api/assistant` runs an honest local directory lookup fallback.
- Automated fee/processing-time scraping from government ministries is intentionally omitted so no unverified figures are fabricated.
