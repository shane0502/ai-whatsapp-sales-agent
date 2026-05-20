import { serverEnv } from "@/lib/env/server";

export async function triggerN8nWorkflow(payload: unknown) {
  if (!serverEnv.n8nWebhookUrl) {
    throw new Error("Missing N8N_WEBHOOK_URL.");
  }

  const response = await fetch(serverEnv.n8nWebhookUrl, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(payload)
  });

  if (!response.ok) {
    throw new Error("n8n webhook request failed.");
  }

  return response.json();
}
