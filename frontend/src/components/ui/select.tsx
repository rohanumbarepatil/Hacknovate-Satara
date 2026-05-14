import type { SelectHTMLAttributes } from "react";
import { cn } from "@/utils/cn";

export const Select = ({ className, ...props }: SelectHTMLAttributes<HTMLSelectElement>) => (
  <select
    className={cn(
      "w-full rounded-xl border border-white/15 bg-graphite px-3 py-2 text-sm outline-none transition focus:border-aiblue",
      className
    )}
    {...props}
  />
);
