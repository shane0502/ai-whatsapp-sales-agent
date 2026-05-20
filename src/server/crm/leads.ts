import type { Lead } from "@/types/lead";

export async function logLeadActivity(lead: Lead) {
  void lead;
  return { ok: true };
}
