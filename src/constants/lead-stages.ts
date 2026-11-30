export type LeadStageValue =
  | "new"
  | "contacted"
  | "in_progress"
  | "proposal_sent"
  | "negotiation"
  | "closed_won"
  | "closed_lost"
  | "spam";

export interface LeadStageMeta {
  value: LeadStageValue;
  label: string;
  shortLabel: string;
  description: string;
  badgeClass: string;
  isPipeline: boolean;
}

export const LEAD_STAGES: LeadStageMeta[] = [
  {
    value: "new",
    label: "New Lead",
    shortLabel: "New",
    description: "Inquiry received, awaiting first response",
    badgeClass: "text-accent-neon border-accent-neon/30 bg-accent-neon/10",
    isPipeline: true,
  },
  {
    value: "contacted",
    label: "Contacted",
    shortLabel: "Contacted",
    description: "Initial outreach sent to client",
    badgeClass: "text-purple-400 border-purple-400/30 bg-purple-400/10",
    isPipeline: true,
  },
  {
    value: "in_progress",
    label: "Discovery",
    shortLabel: "Discovery",
    description: "Requirements & technical scope in progress",
    badgeClass: "text-blue-400 border-blue-400/30 bg-blue-400/10",
    isPipeline: true,
  },
  {
    value: "proposal_sent",
    label: "Proposal Sent",
    shortLabel: "Proposal",
    description: "Architecture quote / proposal delivered",
    badgeClass: "text-accent-orange border-accent-orange/30 bg-accent-orange/10",
    isPipeline: true,
  },
  {
    value: "negotiation",
    label: "Negotiation",
    shortLabel: "Negotiation",
    description: "Reviewing terms, pricing, and timeline",
    badgeClass: "text-amber-400 border-amber-400/30 bg-amber-400/10",
    isPipeline: true,
  },
  {
    value: "closed_won",
    label: "Won",
    shortLabel: "Won",
    description: "Deal closed & project kicked off",
    badgeClass: "text-[#00F5D4] border-[#00F5D4]/30 bg-[#00F5D4]/10",
    isPipeline: true,
  },
  {
    value: "closed_lost",
    label: "Lost",
    shortLabel: "Lost",
    description: "Opportunity closed without deal",
    badgeClass: "text-red-400 border-red-400/30 bg-red-400/10",
    isPipeline: false,
  },
  {
    value: "spam",
    label: "Archived",
    shortLabel: "Archived",
    description: "Archived or spam inquiry",
    badgeClass: "text-text-low border-border-dim/40 bg-white/5",
    isPipeline: false,
  },
];

export const PIPELINE_STAGES = LEAD_STAGES.filter((s) => s.isPipeline);

export function getStageMeta(value: string): LeadStageMeta {
  return LEAD_STAGES.find((s) => s.value === value) || LEAD_STAGES[0];
}
