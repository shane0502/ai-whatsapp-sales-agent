# AI WhatsApp Sales Agent

Lean AI-first SaaS MVP for WhatsApp sales automation.

## Goal

Help SMEs, restaurants, creators, agencies, and small business owners reply faster, capture leads, log CRM activity, and automate follow-ups.

## Tech Stack

- Next.js App Router
- TailwindCSS
- Supabase
- OpenAI API
- n8n
- Vercel

## Getting Started

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Environment Variables

Copy `.env.example` to `.env.local`:

```bash
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
OPENAI_API_KEY=
N8N_WEBHOOK_URL=
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

## Routes

- `/`: landing page
- `/login`: Supabase login
- `/dashboard`: protected MVP dashboard
- `/api/ai/chat`: basic AI chat API

## Deployment

Deploy on Vercel and configure all environment variables in Project Settings.

Minimum production checks:

- Supabase auth callback URL points to `/auth/callback`
- `NEXT_PUBLIC_SITE_URL` uses the production domain
- `npm run build` succeeds
- `/login`, `/dashboard`, and `/api/ai/chat` work

See `docs/deployment-guide.md`.

## Local Setup

See `docs/local-setup.md`.
