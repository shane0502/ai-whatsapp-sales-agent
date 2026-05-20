import OpenAI from "openai";
import { serverEnv } from "@/lib/env/server";

export function createOpenAIClient() {
  if (!serverEnv.openaiApiKey) {
    throw new Error("Missing OPENAI_API_KEY.");
  }

  return new OpenAI({
    apiKey: serverEnv.openaiApiKey
  });
}
