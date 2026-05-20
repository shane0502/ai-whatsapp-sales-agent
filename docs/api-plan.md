# API Plan

MVP API 只覆盖 WhatsApp intake、AI reply、lead capture、CRM logging、follow-up trigger。

## API Routes

### `POST /api/whatsapp/webhook`

Purpose: 接收 WhatsApp inbound message。

Server-only: yes

Responsibilities:

- validate webhook payload
- normalize sender phone and message text
- create or update lead
- log inbound message
- call AI reply service
- trigger follow-up workflow when needed

### `POST /api/ai/reply`

Purpose: 生成 AI WhatsApp reply。

Server-only: yes

Responsibilities:

- load business context
- build short sales-agent prompt
- call OpenAI API
- return concise reply text

MVP note: This can initially be internal-only and called from `/api/whatsapp/webhook` instead of being exposed to UI.

Current MVP route: `POST /api/ai/chat`

Request:

```json
{
  "businessName": "Demo Restaurant",
  "customerMessage": "Do you have a table for 4 tonight?",
  "language": "English"
}
```

Response:

```json
{
  "ok": true,
  "data": {
    "reply": "Yes, what time would you like to come in?"
  }
}
```

### `POST /api/leads`

Purpose: create lead manually or from integrations。

Server-only: recommended for MVP

Responsibilities:

- validate lead fields
- insert lead into Supabase
- return lead id

### `GET /api/leads`

Purpose: dashboard lead list。

Server-only: no, but must require authenticated user before public launch。

Responsibilities:

- fetch leads by business
- return minimal dashboard fields

### `POST /api/follow-ups/trigger`

Purpose: trigger n8n follow-up automation。

Server-only: yes

Responsibilities:

- validate lead id and follow-up intent
- send payload to `N8N_WEBHOOK_URL`
- log trigger status

## Response Shape

Use simple JSON:

```json
{
  "ok": true,
  "data": {}
}
```

For errors:

```json
{
  "ok": false,
  "error": "Short error message"
}
```

## Cost Control

- Do not send full message history by default.
- Keep AI prompts short.
- Store lead status as structured fields.
- Add rate limiting before public launch.
