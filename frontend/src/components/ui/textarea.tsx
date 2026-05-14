import type { TextareaHTMLAttributes } from "react";
import { cn } from "@/utils/cn";

export const Textarea = ({ className, ...props }: TextareaHTMLAttributes<HTMLTextAreaElement>) => (
  <textarea
    className={cn(
      "w-full rounded-xl border border-white/15 bg-graphite px-3 py-2 text-sm outline-none transition placeholder:text-silver-gray/70 focus:border-aiblue",
      className
    )}
    {...props}
  />
);
