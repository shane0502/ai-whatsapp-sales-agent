# Local Setup

Use this checklist to make the MVP runnable locally.

## 1. Install dependencies

```bash
npm install
```

## 2. Create `.env.local`

Copy `.env.example` to `.env.local` and fill:

```bash
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
OPENAI_API_KEY=
N8N_WEBHOOK_URL=
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

## 3. Configure Supabase

In Supabase SQL Editor, run:

```bash
supabase/migrations/001_initial_schema.sql
```

In Supabase Auth settings, add redirect URL:

```bash
http://localhost:3000/auth/callback
```

For production, add:

```bash
https://your-domain.com/auth/callback
```

## 4. Run app

```bash
npm run dev
```

Open:

```bash
http://localhost:3000
```

## 5. Smoke test

- `/` loads landing page
- `/login` loads auth page
- email magic link is sent from the browser Supabase client
- email magic link redirects to client-side `/auth/callback`
- `/dashboard` redirects unauthenticated users to `/login`
- `POST /api/ai/chat` returns an AI reply when `OPENAI_API_KEY` is set

## Google OAuth

Google login requires a free Google Cloud OAuth Client ID and Client Secret.

Add this redirect URL in Google Cloud:

```bash
https://qgbuvrnlsgzfszeyyupb.supabase.co/auth/v1/callback
```

Then enable Google provider in Supabase Auth Providers.
