# Architecture

AI WhatsApp Sales Agent 使用 lean Next.js architecture，目标是先完成可上线 MVP，再逐步扩展。

## App Structure

- `src/app`: Next.js App Router routes and pages。当前包含 landing page 与 dashboard placeholder。
- `src/components`: reusable UI components，例如 shared header。
- `src/lib`: external service clients and integration helpers。
- `src/server`: server-only business logic，例如 AI sales agent prompt 与 CRM logging。
- `src/types`: shared TypeScript types。

## System Components

### Next.js

Next.js 负责 UI、API routes、server-side orchestration。MVP 阶段优先使用 App Router，避免过早拆分成多个 services。

### Supabase

Supabase 负责 persistent data：

- businesses
- leads
- messages
- follow_ups

Client-side 只使用 anon key。Server-side 才能使用 service role key。

### OpenAI API

OpenAI API 负责生成 WhatsApp reply。Prompt 必须短、明确、低 token usage。

MVP 默认策略：

- 不传完整 chat history
- 只传当前 message、business context、lead status
- 回复应简短并推动下一步 qualification

### n8n

n8n 负责 external automation，例如 follow-up reminder、CRM sync、notification。

Next.js 只触发 webhook，不在 app 内实现复杂 workflow builder。

### Vercel

Vercel 负责 hosting、environment variables、deployment pipeline。

## Data Flow

1. WhatsApp webhook sends inbound message to Next.js API route.
2. Server validates payload and logs message to Supabase.
3. Server builds concise prompt and calls OpenAI API.
4. AI reply is saved to Supabase.
5. Lead fields are created or updated.
6. Follow-up event is sent to n8n if needed.
7. Dashboard reads lead and activity data from Supabase.

## Boundaries

- UI 不直接调用 OpenAI API。
- UI 不接触 `SUPABASE_SERVICE_ROLE_KEY`。
- n8n handles automation; Next.js handles product logic。
- Supabase is the source of truth for CRM data。
