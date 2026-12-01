import React from "react";
import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  centered?: boolean;
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  centered = false,
  className,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "mb-12",
        centered && "text-center mx-auto max-w-3xl",
        className
      )}
    >
      {eyebrow && (
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-red-50 text-red-800 border border-red-200/70 mb-3">
          <span className="w-1.5 h-1.5 rounded-full bg-red-700 animate-pulse"></span>
          {eyebrow}
        </div>
      )}
      <h2 className="text-3xl sm:text-4xl font-extrabold text-stone-900 tracking-tight font-display">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base sm:text-lg text-stone-600 leading-relaxed font-sans">
          {description}
        </p>
      )}
    </div>
  );
}
