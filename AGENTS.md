# AGENTS.md

## Project

AI WhatsApp Sales Agent MVP for global SMEs, restaurants, creators, small businesses, and agencies.

## Working Rules

- Communicate with the user in Simplified Chinese.
- Keep code, filenames, APIs, and technical terms in English.
- Plan first, then execute.
- Keep changes small, production-oriented, and MVP-first.
- Avoid unnecessary features and overengineering.
- Prefer mobile-first UI and clean architecture.
- Minimize API cost and token usage.

## Tech Stack

- Next.js
- TailwindCSS
- Supabase
- OpenAI API
- n8n
- Vercel

## Architecture

- `src/app`: routes and pages
- `src/components`: reusable UI components
- `src/lib`: external service clients
- `src/server`: server-only business logic
- `src/types`: shared TypeScript types

## Quality Bar

- Keep files focused and readable.
- Use environment variables for secrets.
- Do not expose server-only keys to the client.
- Add tests only where they reduce real MVP risk.
