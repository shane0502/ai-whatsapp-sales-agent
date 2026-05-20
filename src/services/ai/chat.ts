import { createOpenAIClient } from "@/lib/openai/client";

export type BasicChatInput = {
  businessName?: string;
  customerMessage: string;
  language?: string;
};

const MAX_MESSAGE_LENGTH = 600;
const AI_MODEL = "gpt-5-nano";

export async function generateBasicReply(input: BasicChatInput) {
  const openai = createOpenAIClient();
  const businessName = input.businessName || "the business";
  const language = input.language || "the customer's language";
  const customerMessage = input.customerMessage.slice(0, MAX_MESSAGE_LENGTH);

  const response = await openai.chat.completions.create({
    model: AI_MODEL,
    temperature: 0.4,
    max_tokens: 120,
    messages: [
      {
        role: "system",
        content: [
          `You are a WhatsApp sales assistant for ${businessName}.`,
          `Reply in ${language}.`,
          "Keep it short, helpful, and ask one clear next question."
        ].join(" ")
      },
      {
        role: "user",
        content: customerMessage
      }
    ]
  });

  return response.choices[0]?.message.content?.trim() || "";
}
