"use client";

/**
 * @author: @kokonut-labs
 * @description: Slide Text Button with animated vertical text transition
 * @version: 1.0.0
 * @date: 2025-11-02
 * @license: MIT
 * @website: https://kokonutui.com
 * @github: https://github.com/kokonut-labs/kokonutui
 */

import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { cn } from "../../utils/cn"; // Assume standard utility

interface SlideTextButtonProps
  extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  text?: string;
  hoverText?: string;
  href?: string;
  className?: string;
  variant?: "default" | "ghost" | "primary" | "outline";
}

export default function SlideTextButton({
  text = "Browse Components",
  hoverText,
  href = "/",
  className,
  variant = "default",
  ...props
}: SlideTextButtonProps) {
  const slideText = hoverText ?? text;
  
  let variantStyles = "";
  switch(variant) {
    case "ghost":
      variantStyles = "border border-black/10 text-black hover:bg-black/5 dark:border-white/10 dark:text-white dark:hover:bg-white/5";
      break;
    case "primary":
      variantStyles = "bg-blue-600 hover:bg-blue-500 text-white shadow-[0_0_20px_rgba(37,99,235,0.4)]";
      break;
    case "outline":
      variantStyles = "border border-slate-700 bg-slate-800/50 hover:bg-slate-800 text-white backdrop-blur-md";
      break;
    default:
      variantStyles = "bg-black text-white hover:bg-black/90 dark:bg-white dark:text-black dark:hover:bg-white/90";
  }

  return (
    <motion.div
      animate={{ x: 0, opacity: 1, transition: { duration: 0.2 } }}
      className="relative w-full sm:w-auto"
      initial={{ x: 0, opacity: 0 }}
    >
      <Link
        className={cn(
          "group relative inline-flex h-12 w-full sm:w-auto items-center justify-center overflow-hidden rounded-lg px-8 font-medium text-[15px] transition-all duration-300 md:min-w-40 hover:scale-105",
          variantStyles,
          className
        )}
        to={href}
        {...(props as any)}
      >
        <span className="relative inline-flex items-center justify-center w-full transition-transform duration-300 ease-in-out group-hover:-translate-y-full">
          <span className="flex items-center gap-2 opacity-100 transition-opacity duration-300 group-hover:opacity-0">
            <span className="font-semibold">{text}</span>
          </span>
          <span className="absolute top-full left-0 flex items-center justify-center w-full gap-2 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            <span className="font-semibold">{slideText}</span>
          </span>
        </span>
      </Link>
    </motion.div>
  );
}
