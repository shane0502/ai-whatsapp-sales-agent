# Deployment Guide

This guide covers MVP deployment to Vercel with Supabase, OpenAI API, and n8n。

## Environment Variables

Create these variables in Vercel Project Settings:

```bash
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
OPENAI_API_KEY=
N8N_WEBHOOK_URL=
NEXT_PUBLIC_SITE_URL=
```

## Supabase Setup

1. Create a Supabase project.
2. Create MVP tables from `docs/database-schema.md`.
3. Copy project URL into `NEXT_PUBLIC_SUPABASE_URL`.
4. Copy anon key into `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
5. Copy service role key into `SUPABASE_SERVICE_ROLE_KEY`.
6. Add auth callback URL: `https://your-domain.com/auth/callback`.
7. Enable Row Level Security before public launch.

## Google Login Setup

Google login is optional for MVP demo. To enable it:

1. Create a free Google Cloud OAuth client.
2. Add Supabase callback URL:

```bash
https://qgbuvrnlsgzfszeyyupb.supabase.co/auth/v1/callback
```

3. Add Google Client ID and Client Secret in Supabase Auth Providers.

## OpenAI Setup

1. Create an OpenAI API key.
2. Add it to Vercel as `OPENAI_API_KEY`.
3. Keep prompts short to reduce token cost.
4. Monitor usage during beta.

## n8n Setup

1. Create an n8n workflow.
2. Add a webhook trigger.
3. Copy webhook URL into `N8N_WEBHOOK_URL`.
4. Use n8n for follow-up reminders and external notifications.

## Vercel Deployment

1. Connect the Git repository to Vercel.
2. Set framework preset to Next.js.
3. Add environment variables.
4. Set `NEXT_PUBLIC_SITE_URL` to the deployed domain.
5. Deploy preview.
6. Test landing page, login, dashboard route, and AI API route.
7. Deploy production.

## Deployment Checklist

- `npm install` succeeds
- `npm run build` succeeds
- all environment variables are configured
- `NEXT_PUBLIC_SITE_URL` matches the deployed domain
- Supabase auth callback URL is configured
- Supabase tables exist
- OpenAI API key works
- n8n webhook returns success
- `/` loads landing page
- `/dashboard` loads dashboard placeholder

## Production Notes

- Never expose `SUPABASE_SERVICE_ROLE_KEY` to client-side code.
- Add webhook signature verification before public launch.
- Add rate limiting before public launch.
- Keep logs free of customer secrets and full API keys.
