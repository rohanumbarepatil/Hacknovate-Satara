import { cn } from "@/utils/cn";

interface BadgeProps {
  label: string;
  tone?: "default" | "danger" | "warning";
}

export const Badge = ({ label, tone = "default" }: BadgeProps) => (
  <span
    className={cn(
      "rounded-full px-2.5 py-1 text-xs font-medium",
      tone === "default" && "bg-aiblue/15 text-aiblue",
      tone === "danger" && "bg-danger/15 text-danger",
      tone === "warning" && "bg-amber-500/20 text-amber-300"
    )}
  >
    {label}
  </span>
);
