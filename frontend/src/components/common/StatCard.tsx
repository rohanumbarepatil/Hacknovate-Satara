import { Card } from "@/components/ui/card";
import type { LucideIcon } from "lucide-react";

interface StatCardProps {
  title: string;
  value: string;
  trend: string;
  icon: LucideIcon;
}

export const StatCard = ({ title, value, trend, icon: Icon }: StatCardProps) => (
  <Card className="premium-gradient">
    <div className="flex items-center justify-between">
      <div>
        <p className="text-xs uppercase tracking-wide text-silver-gray">{title}</p>
        <h3 className="mt-1 text-2xl font-semibold">{value}</h3>
        <p className="text-xs text-aiblue">{trend}</p>
      </div>
      <div className="rounded-xl bg-white/5 p-3">
        <Icon className="size-5 text-offwhite" />
      </div>
    </div>
  </Card>
);
