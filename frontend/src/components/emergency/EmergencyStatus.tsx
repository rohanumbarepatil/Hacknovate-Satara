import { Activity, CheckCircle2, Radio } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const STATUS_LINES = [
  "Acquiring GPS coordinates...",
  "Contacts notified via SMS.",
  "Nearest responder contacted.",
  "Dispatch confirmed. ETA ~4 min."
];

export const EmergencyStatus = ({ active, step = 0 }: { active: boolean; step?: number }) => (
  <Card>
    <div className="mb-2 flex items-center justify-between">
      <h3 className="text-lg font-semibold">Emergency Status</h3>
      <Badge label={active ? "ACTIVE" : "READY"} tone={active ? "danger" : "default"} />
    </div>
    <div className="space-y-2 text-sm text-silver-gray">
      <p className="flex items-center gap-2">
        <Activity className={`size-4 ${active ? "text-danger animate-pulse" : "text-aiblue"}`} />
        {active ? STATUS_LINES[Math.min(step, STATUS_LINES.length - 1)] : "Awaiting trigger"}
      </p>
      <p className="flex items-center gap-2">
        <Radio className="size-4 text-danger" />
        {active ? "Location sharing active" : "Location channel ready"}
      </p>
      {active && step >= 3 && (
        <p className="flex items-center gap-2 text-emerald-400">
          <CheckCircle2 className="size-4" /> Responders have been alerted
        </p>
      )}
    </div>
  </Card>
);
