import { createOpenAIClient } from "@/lib/openai/client";

export type BasicChatInput = {
  businessName?: string;
  customerMessage: string;
  language?: string;
};

export async function generateBasicReply(input: BasicChatInput) {
  const openai = createOpenAIClient();
  const businessName = input.businessName || "the business";
  const language = input.language || "the customer's language";

  const response = await openai.chat.completions.create({
    model: "gpt-4o-mini",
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
        content: input.customerMessage
      }
    ]
  });

  return response.choices[0]?.message.content?.trim() || "";
}
