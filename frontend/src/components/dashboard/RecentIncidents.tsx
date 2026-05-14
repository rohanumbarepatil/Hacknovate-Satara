import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const data = [
  { id: "I-1201", type: "Road Accident", severity: "critical", status: "assigned" },
  { id: "I-1198", type: "Fire Outbreak", severity: "high", status: "open" },
  { id: "I-1197", type: "Medical SOS", severity: "moderate", status: "resolved" }
];

export const RecentIncidents = () => (
  <Card>
    <h3 className="mb-3 text-lg font-semibold">Recent Incidents</h3>
    <div className="space-y-2">
      {data.map((item) => (
        <div key={item.id} className="flex items-center justify-between rounded-lg bg-white/5 p-3">
          <div>
            <p className="font-medium">{item.type}</p>
            <p className="text-xs text-silver-gray">{item.id}</p>
          </div>
          <div className="flex items-center gap-2">
            <Badge label={item.severity.toUpperCase()} tone={item.severity === "critical" ? "danger" : "warning"} />
            <span className="text-xs text-silver-gray">{item.status}</span>
          </div>
        </div>
      ))}
    </div>
  </Card>
);
