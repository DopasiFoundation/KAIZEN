import React from "react";
import { cn } from "@/lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  children: React.ReactNode;
  icon?: React.ReactNode;
}

export function Button({
  className,
  variant = "primary",
  size = "md",
  children,
  icon,
  ...props
}: ButtonProps) {
  const variantStyles = {
    primary:
      "bg-stone-900 text-white hover:bg-stone-800 shadow-sm border border-transparent active:scale-[0.99]",
    secondary:
      "bg-red-700 text-white hover:bg-red-800 shadow-sm border border-transparent active:scale-[0.99]",
    outline:
      "bg-white text-stone-800 border border-stone-300 hover:bg-stone-50 hover:border-stone-400 active:scale-[0.99]",
    ghost:
      "bg-transparent text-stone-700 hover:bg-stone-100 border border-transparent",
  };

  const sizeStyles = {
    sm: "px-3 py-1.5 text-xs font-medium rounded-lg gap-1.5",
    md: "px-4 py-2.5 text-sm font-semibold rounded-lg gap-2",
    lg: "px-6 py-3.5 text-base font-semibold rounded-xl gap-2.5",
  };

  return (
    <button
      className={cn(
        "inline-flex items-center justify-center transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-red-700 focus:ring-offset-2 disabled:opacity-60 disabled:cursor-not-allowed",
        variantStyles[variant],
        sizeStyles[size],
        className
      )}
      {...props}
    >
      {children}
      {icon && <span className="inline-flex shrink-0">{icon}</span>}
    </button>
  );
}
