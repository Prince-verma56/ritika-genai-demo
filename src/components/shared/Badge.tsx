import type { ReactNode } from "react";
import { cn } from "../../utils/cn";

interface BadgeProps {
  children: ReactNode;
  tone?: "blue" | "teal" | "green" | "amber" | "red" | "slate";
}

export function Badge({ children, tone = "slate" }: BadgeProps) {
  const tones = {
    blue: "bg-primary/10 text-primary",
    teal: "bg-secondary/10 text-secondary",
    green: "bg-success/10 text-success",
    amber: "bg-warning/10 text-warning",
    red: "bg-error/10 text-error",
    slate: "bg-slate-500/10 text-slate-500 dark:text-muted"
  };

  return <span className={cn("rounded-full px-3 py-1 text-xs font-semibold", tones[tone])}>{children}</span>;
}
