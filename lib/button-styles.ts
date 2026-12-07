import { cn } from "@/lib/utils"

/**
 * Site-wide button look: a raised, glossy key — top highlight, darker bottom edge,
 * small drop shadow — in the site's neutral palette. Every CTA uses these two so
 * heights and depth match everywhere.
 */
const base = cn(
  "inline-flex h-9 shrink-0 items-center justify-center gap-1.5 rounded-lg px-4",
  "font-sans text-sm font-medium whitespace-nowrap select-none",
  "transition-[transform,box-shadow,background-color,filter] duration-150",
  "hover:brightness-110 active:translate-y-px",
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-400 focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-50 dark:focus-visible:ring-offset-neutral-950",
)

export const btnPrimary = cn(
  base,
  "text-white",
  "border border-neutral-950 dark:border-black",
  "bg-gradient-to-b from-neutral-700 to-neutral-900",
  "shadow-[inset_0_1px_0_rgba(255,255,255,0.22),inset_0_-2px_0_rgba(0,0,0,0.35),0_1px_2px_rgba(0,0,0,0.25),0_4px_10px_-4px_rgba(0,0,0,0.35)]",
  "dark:ring-1 dark:ring-white/10",
  "active:shadow-[inset_0_1px_3px_rgba(0,0,0,0.45)]",
)

export const btnSecondary = cn(
  base,
  "text-neutral-800 dark:text-neutral-100",
  "border border-neutral-300 dark:border-neutral-700",
  "bg-gradient-to-b from-white to-neutral-100 dark:from-neutral-800 dark:to-neutral-900",
  "shadow-[inset_0_1px_0_#fff,inset_0_-2px_0_rgba(0,0,0,0.07),0_1px_2px_rgba(0,0,0,0.08)]",
  "dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08),inset_0_-2px_0_rgba(0,0,0,0.4),0_1px_2px_rgba(0,0,0,0.4)]",
  "active:shadow-[inset_0_1px_3px_rgba(0,0,0,0.15)] dark:active:shadow-[inset_0_1px_3px_rgba(0,0,0,0.6)]",
)
