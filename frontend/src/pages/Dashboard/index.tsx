import { Activity, AlertTriangle, Cpu, MapPinned } from "lucide-react";
import { useEffect, useState } from "react";
import { StatCard } from "@/components/common/StatCard";
import { LiveAlerts } from "@/components/dashboard/LiveAlerts";
import { RecentIncidents } from "@/components/dashboard/RecentIncidents";
import { QuickActions } from "@/components/dashboard/QuickActions";
import { AIInsightsPanel } from "@/components/dashboard/AIInsightsPanel";
import { NotificationCenter } from "@/components/dashboard/NotificationCenter";
import { MapPreview } from "@/components/dashboard/MapPreview";
import { ChatbotPanel } from "@/components/chatbot/ChatbotPanel";

const useCounter = (target: number, duration = 1200) => {
  const [val, setVal] = useState(0);
  useEffect(() => {
    let start = 0;
    const step = Math.ceil(target / (duration / 16));
    const t = setInterval(() => {
      start += step;
      if (start >= target) { setVal(target); clearInterval(t); }
      else setVal(start);
    }, 16);
    return () => clearInterval(t);
  }, [target, duration]);
  return val;
};

export const DashboardPage = () => {
  const alerts = useCounter(18);
  const incidents = useCounter(42);
  const confidence = useCounter(93);
  const zones = useCounter(27);
  const today = new Date().toLocaleDateString("en-IN", { weekday: "long", year: "numeric", month: "long", day: "numeric" });

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold">Command Dashboard</h2>
        <span className="text-xs text-silver-gray">{today}</span>
      </div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Active Alerts" value={String(alerts)} trend="+12% this hour" icon={AlertTriangle} />
        <StatCard title="Open Incidents" value={String(incidents)} trend="8 critical" icon={Activity} />
        <StatCard title="AI Confidence" value={`${confidence}%`} trend="Prediction model stable" icon={Cpu} />
        <StatCard title="Tracked Zones" value={String(zones)} trend="3 hotspots escalating" icon={MapPinned} />
      </div>
      <div className="grid gap-4 lg:grid-cols-3">
        <div className="space-y-4 lg:col-span-2">
          <LiveAlerts />
          <RecentIncidents />
          <MapPreview />
        </div>
        <div className="space-y-4">
          <QuickActions />
          <AIInsightsPanel />
          <NotificationCenter />
        </div>
      </div>
      <ChatbotPanel />
    </div>
  );
};
