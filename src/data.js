export const STAGES = [
  "Send Proposal",
  "Negotiation & Agreement",
  "Onboarding",
  "Execution",
  "Completion & Closure",
];

export const sampleProjects = [
  {
    id: 1,
    name: "Website Revamp",
    client: "ABC Corp",
    stage: "Execution",
    lastUpdated: "2025-08-30",
    owner: "Sanya",
    nextStep: "Send design draft",
    updates: [
      { stage: "Send Proposal", status: "Done", date: "2025-08-20", notes: "Sent, awaiting feedback" },
      { stage: "Negotiation & Agreement", status: "Done", date: "2025-08-23", notes: "Signed agreement" },
      { stage: "Onboarding", status: "Done", date: "2025-08-25", notes: "Kickoff call done" },
      { stage: "Execution", status: "Pending", date: "2025-08-30", notes: "Draft sent" },
    ],
  },
];
