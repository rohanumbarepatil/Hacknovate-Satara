import { useEffect, useRef, useState } from "react";
import { AlertPopup } from "@/components/common/AlertPopup";
import { Card } from "@/components/ui/card";
import type { AlertItem } from "@/types";

const FEED: Omit<AlertItem, "id" | "createdAt">[] = [
  { title: "High-risk zone detected", message: "Three citizen reports in 10 min around Station Road.", level: "warning" },
  { title: "Flood advisory", message: "Water level rapidly increasing in Sector 4.", level: "danger" },
  { title: "Medical SOS received", message: "Citizen triggered SOS near City Hospital gate.", level: "critical" },
  { title: "Fire reported", message: "Smoke detected near Market Lane, Unit 7.", level: "danger" },
  { title: "Crowd surge alert", message: "Unusual gathering reported at Central Park.", level: "warning" },
  { title: "Power outage", message: "Grid failure affecting Sector 9 & 10.", level: "info" }
];

let counter = 0;
const makeAlert = (): AlertItem => {
  const base = FEED[counter % FEED.length];
  counter++;
  return { ...base, id: `a-${Date.now()}`, createdAt: new Date().toISOString() };
};

export const LiveAlerts = () => {
  const [alerts, setAlerts] = useState<AlertItem[]>([makeAlert(), makeAlert()]);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    timerRef.current = setInterval(() => {
      setAlerts((prev) => [makeAlert(), ...prev.slice(0, 3)]);
    }, 5000);
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, []);

  return (
    <Card>
      <div className="mb-3 flex items-center gap-2">
        <h3 className="text-lg font-semibold">Live Alerts</h3>
        <span className="ml-auto flex items-center gap-1 text-xs text-emerald-400">
          <span className="size-1.5 animate-pulse rounded-full bg-emerald-400" />
          Live
        </span>
      </div>
      <div className="space-y-3">
        {alerts.map((alert) => (
          <AlertPopup key={alert.id} alert={alert} />
        ))}
      </div>
    </Card>
  );
};
