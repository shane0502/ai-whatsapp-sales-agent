export type LeadStatus = "new" | "qualified" | "follow_up" | "closed";

export type Lead = {
  id: string;
  name: string;
  phone: string;
  status: LeadStatus;
  lastMessage: string;
  createdAt: string;
};
