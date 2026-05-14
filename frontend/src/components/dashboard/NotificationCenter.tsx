import { BellRing } from "lucide-react";
import { Card } from "@/components/ui/card";

const items = [
  "Ambulance #23 dispatched to West End.",
  "Police unit acknowledged your hotspot alert.",
  "Community alert delivered to 312 users."
];

export const NotificationCenter = () => (
  <Card>
    <div className="mb-3 flex items-center gap-2">
      <BellRing className="size-4 text-aiblue" />
      <h3 className="text-lg font-semibold">Notification Center</h3>
    </div>
    <div className="space-y-2 text-sm text-silver-gray">
      {items.map((item) => (
        <p key={item} className="rounded-lg bg-white/5 p-2">
          {item}
        </p>
      ))}
    </div>
  </Card>
);
