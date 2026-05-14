import { Siren } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/utils/cn";

export const SOSButton = ({ onClick, active }: { onClick: () => void; active: boolean }) => (
  <Button
    onClick={onClick}
    variant="danger"
    className={cn(
      "mx-auto size-44 rounded-full text-2xl font-bold shadow-[0_0_40px_rgba(229,57,53,.6)] transition",
      active && "animate-pulse-soft"
    )}
  >
    <Siren className="size-8" />
    SOS
  </Button>
);
