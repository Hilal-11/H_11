"use client"
import { useState, type ReactNode } from "react"
import { ChevronDown } from "lucide-react"
import { btnSecondary } from "@/lib/button-styles"
import { cn } from "@/lib/utils"

/**
 * Caps the height of its content on small screens, fades/blurs the bottom edge,
 * and shows a "Show more" button. From `lg` up the content is always shown in full.
 */
export function FadeExpand({
  children,
  collapsedClassName = "max-h-[420px]",
  moreLabel = "Show more",
  lessLabel = "Show less",
}: {
  children: ReactNode
  /** Height cap while collapsed (applies below lg only). */
  collapsedClassName?: string
  moreLabel?: string
  lessLabel?: string
}) {
  const [open, setOpen] = useState(false)

  return (
    <div className="relative">
      <div className={cn("overflow-hidden lg:max-h-none", !open && collapsedClassName)}>{children}</div>

      {!open && <BottomFade className="lg:hidden" />}

      <div className={cn("flex justify-center lg:hidden", open ? "mt-4" : "absolute inset-x-0 bottom-3 z-20")}>
        <button type="button" onClick={() => setOpen((v) => !v)} aria-expanded={open} className={btnSecondary}>
          {open ? lessLabel : moreLabel}
          <ChevronDown className={cn("size-4 transition-transform", open && "rotate-180")} />
        </button>
      </div>
    </div>
  )
}

/** Gradient + soft blur over the bottom of a clipped area, matching the page background. */
export function BottomFade({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-x-0 bottom-0 z-10 h-40",
        "bg-gradient-to-t from-neutral-50 via-neutral-50/85 to-transparent dark:from-neutral-950 dark:via-neutral-950/85",
        "backdrop-blur-[2px] [mask-image:linear-gradient(to_top,black_40%,transparent)]",
        className,
      )}
    />
  )
}
