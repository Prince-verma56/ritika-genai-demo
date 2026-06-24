import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "../../utils/cn";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "outline";
  children: ReactNode;
}

export function Button({ variant = "primary", className, children, ...props }: ButtonProps) {
  const variants = {
    primary: "bg-primary text-white hover:bg-blue-500",
    secondary: "bg-secondary text-slate-950 hover:bg-teal-300",
    ghost: "bg-transparent text-slate-700 hover:bg-slate-100 dark:text-foreground dark:hover:bg-white/5",
    outline: "border border-border bg-white/60 text-slate-900 hover:bg-white dark:bg-white/5 dark:text-foreground"
  };

  return (
    <button
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-60",
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
