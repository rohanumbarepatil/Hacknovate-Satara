import { Bell, ShieldAlert, TriangleAlert } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { AlertItem } from "@/types";

export const AlertPopup = ({ alert }: { alert: AlertItem }) => {
  const icon =
    alert.level === "critical" || alert.level === "danger" ? (
      <ShieldAlert className="size-5 text-danger" />
    ) : alert.level === "warning" ? (
      <TriangleAlert className="size-5 text-amber-300" />
    ) : (
      <Bell className="size-5 text-aiblue" />
    );

  return (
    <Card className="animate-rise-in border-l-4 border-l-danger">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          {icon}
          <div>
            <h4 className="font-semibold">{alert.title}</h4>
            <p className="text-sm text-silver-gray">{alert.message}</p>
          </div>
        </div>
        <Badge
          label={alert.level.toUpperCase()}
          tone={alert.level === "danger" || alert.level === "critical" ? "danger" : "warning"}
        />
      </div>
    </Card>
  );
};
