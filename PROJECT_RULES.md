# PROJECT_RULES.md

## Product Goal

Build an AI WhatsApp Sales Agent SaaS MVP for global customers.

## MVP Scope

- AI auto reply
- Lead capture
- CRM logging
- Follow-up automation

## Non-Goals

- Full CRM replacement
- Complex analytics
- Multi-channel inbox
- Custom workflow builder
- Enterprise permission system

## Development Principles

- MVP first
- Scalable, but not overbuilt
- Mobile-first
- Clean architecture
- Production-ready defaults
- Low API cost
- Low token usage

## Integration Strategy

- Supabase stores users, businesses, leads, messages, and follow-ups.
- OpenAI generates concise WhatsApp replies.
- n8n handles follow-up workflows and external automations.
- Vercel hosts the Next.js app.

## Cost Control

- Use short prompts.
- Store reusable business context.
- Avoid unnecessary chat history.
- Prefer structured lead fields over long message logs.
- Add rate limits before public launch.
