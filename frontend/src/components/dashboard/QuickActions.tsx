import { FileWarning, MapPin, PhoneCall, Siren } from "lucide-react";
import { Link } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const actions = [
  { to: "/sos", label: "Trigger SOS", icon: Siren, variant: "danger" as const },
  { to: "/incident-report", label: "Report Incident", icon: FileWarning, variant: "default" as const },
  { to: "/contacts", label: "Emergency Contacts", icon: PhoneCall, variant: "outline" as const },
  { to: "/maps", label: "Open Live Map", icon: MapPin, variant: "outline" as const }
];

export const QuickActions = () => (
  <Card>
    <h3 className="mb-3 text-lg font-semibold">Quick Actions</h3>
    <div className="grid gap-2 sm:grid-cols-2">
      {actions.map((a) => (
        <Link key={a.to} to={a.to}>
          <Button variant={a.variant} className="w-full justify-start">
            <a.icon className="size-4" />
            {a.label}
          </Button>
        </Link>
      ))}
    </div>
  </Card>
);
