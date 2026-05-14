import type { InputHTMLAttributes } from "react";
import { cn } from "@/utils/cn";

export const Input = ({ className, ...props }: InputHTMLAttributes<HTMLInputElement>) => (
  <input
    className={cn(
      "w-full rounded-xl border border-white/15 bg-graphite px-3 py-2 text-sm outline-none ring-0 transition placeholder:text-silver-gray/70 focus:border-aiblue",
      className
    )}
    {...props}
  />
);
