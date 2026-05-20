# Roadmap

Roadmap follows MVP-first principle。先验证 WhatsApp sales workflow，再扩展团队和高级自动化。

## MVP

Goal: prove that AI can reply to WhatsApp leads and reduce manual sales work。

Features:

- Landing page
- Dashboard placeholder
- WhatsApp webhook intake
- AI auto reply
- Lead capture
- CRM logging
- n8n follow-up trigger
- Supabase core schema
- Vercel deployment

Success criteria:

- inbound message can create or update a lead
- AI reply is concise and relevant
- lead appears in dashboard
- follow-up workflow can be triggered

## Beta

Goal: make the product usable by early customers。

Features:

- Supabase Auth
- Business profile setup
- Lead status management
- Message history view
- Basic follow-up schedule
- Simple usage limits
- Error logging

Success criteria:

- one business can onboard itself
- user can review captured leads
- follow-ups are reliable enough for daily usage

## Post-MVP

Goal: improve retention and monetization after workflow validation。

Potential features:

- subscription billing
- multi-user workspace
- advanced analytics
- template library
- human handoff
- integrations for HubSpot or Google Sheets
- WhatsApp provider abstraction

## Non-Goals

- Full CRM replacement
- Complex analytics
- Multi-channel inbox
- Enterprise permission system
- Custom workflow builder
