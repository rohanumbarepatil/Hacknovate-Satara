import { BrainCircuit } from "lucide-react";
import { Card } from "@/components/ui/card";

const insights = [
  "Peak emergency calls expected between 6PM–8PM.",
  "Recommend pre-positioning responders near Station Road.",
  "Incident clusters suggest weather-linked risk today."
];

export const AIInsightsPanel = () => (
  <Card className="premium-gradient">
    <div className="mb-3 flex items-center gap-2">
      <BrainCircuit className="size-5 text-aiblue" />
      <h3 className="text-lg font-semibold">AI Insights</h3>
      <span className="ml-auto flex items-center gap-1 text-xs text-emerald-400">
        <span className="size-1.5 animate-pulse rounded-full bg-emerald-400" />
        Live
      </span>
    </div>
    <ul className="space-y-2 text-sm text-silver-gray">
      {insights.map((i) => (
        <li key={i} className="flex items-start gap-2">
          <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-aiblue" />
          {i}
        </li>
      ))}
    </ul>
  </Card>
);
