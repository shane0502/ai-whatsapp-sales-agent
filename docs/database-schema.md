# Database Schema

This is the MVP Supabase schema. 正式 schema 文件位于 `supabase/migrations/001_initial_schema.sql`。

## Conceptual Model

### `businesses`

Stores each customer business.

Core fields:

- `id`
- `name`
- `whatsapp_phone`
- `business_context`
- `created_at`

### `leads`

Stores sales leads captured from WhatsApp.

Core fields:

- `id`
- `business_id`
- `name`
- `phone`
- `status`
- `last_message`
- `created_at`
- `updated_at`

### `messages`

Stores inbound and outbound WhatsApp messages.

Core fields:

- `id`
- `business_id`
- `lead_id`
- `direction`
- `body`
- `created_at`

### `follow_ups`

Stores follow-up tasks and automation state.

Core fields:

- `id`
- `business_id`
- `lead_id`
- `status`
- `scheduled_at`
- `triggered_at`
- `created_at`

## SQL Draft

Use `supabase/migrations/001_initial_schema.sql` as the executable SQL source.

## MVP Notes

- Keep status fields as `text` first for speed.
- Add Row Level Security before public launch.
- Add `users` and workspace membership only when auth is implemented.
- Do not store unnecessary full conversation context for AI calls.
