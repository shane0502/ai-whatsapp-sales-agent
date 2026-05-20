"use server";

import { generateBasicReply } from "@/services/ai/chat";

export type AiDemoState = {
  reply?: string;
  error?: string;
};

export async function generateAiDemoReply(
  _state: AiDemoState,
  formData: FormData
): Promise<AiDemoState> {
  const customerMessage = String(formData.get("customerMessage") || "").trim();

  if (!customerMessage) {
    return { error: "Enter a customer message first." };
  }

  try {
    const reply = await generateBasicReply({
      businessName: "AI WhatsApp Sales Agent",
      customerMessage,
      language: "the customer's language"
    });

    return { reply };
  } catch {
    return { error: "AI reply failed. Check OPENAI_API_KEY in Vercel." };
  }
}
