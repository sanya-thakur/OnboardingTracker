export default function StageBadge({ stage }) {
  const colors = {
    "Send Proposal": "bg-gray-200 text-gray-700",
    "Negotiation & Agreement": "bg-yellow-200 text-yellow-800",
    "Onboarding": "bg-blue-200 text-blue-800",
    "Execution": "bg-purple-200 text-purple-800",
    "Completion & Closure": "bg-green-200 text-green-800",
  };

  return (
    <span className={`px-2 py-1 text-xs font-medium rounded-full ${colors[stage] || "bg-gray-200"}`}>
      {stage}
    </span>
  );
}
