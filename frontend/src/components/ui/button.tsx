import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/utils/cn";

type Variant = "default" | "outline" | "danger" | "ghost";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
}

const variants: Record<Variant, string> = {
  default: "bg-aiblue text-white hover:bg-aiblue/90",
  outline: "border border-white/20 bg-transparent hover:bg-white/10",
  danger: "bg-danger text-white hover:bg-danger/90",
  ghost: "bg-transparent hover:bg-white/10"
};

export const Button = ({ className, variant = "default", ...props }: ButtonProps) => (
  <button
    className={cn(
      "inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2 text-sm font-medium transition-all disabled:cursor-not-allowed disabled:opacity-50",
      variants[variant],
      className
    )}
    {...props}
  />
);
