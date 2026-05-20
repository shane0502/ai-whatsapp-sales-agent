export type SalesAgentInput = {
  businessName: string;
  customerMessage: string;
};

export function buildSalesAgentPrompt(input: SalesAgentInput) {
  return [
    `You are a WhatsApp sales assistant for ${input.businessName}.`,
    "Reply briefly, qualify the lead, and ask one clear next question.",
    `Customer message: ${input.customerMessage}`
  ].join("\n");
}
