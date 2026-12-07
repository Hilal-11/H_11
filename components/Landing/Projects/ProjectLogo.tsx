import Image from "next/image"
import type { ComponentType } from "react"
import { cn } from "@/lib/utils"

interface ProjectLogoProps {
  name: string
  /** Path under /public, e.g. "/projects/snaplinklogo.svg". */
  logo?: string
  /** Shown when there's no logo file yet. */
  Icon?: ComponentType<{ className?: string }>
  /** Box size, e.g. "size-9". Defaults to size-9. */
  className?: string
  iconClassName?: string
}

/**
 * The product's own app icon in a rounded tile. Each logo file already carries its
 * own background, so the tile only clips it and adds a hairline ring that keeps light
 * logos visible on light backgrounds and dark ones on dark backgrounds.
 */
export function ProjectLogo({ name, logo, Icon, className, iconClassName }: ProjectLogoProps) {
  const tile = "relative flex size-9 shrink-0 items-center justify-center overflow-hidden rounded-[22%] ring-1"

  if (logo) {
    return (
      <span className={cn(tile, "bg-white ring-neutral-900/10 dark:ring-white/15", className)}>
        <Image src={logo} alt={`${name} logo`} fill sizes="48px" unoptimized className="object-cover" />
      </span>
    )
  }

  // No logo yet: a neutral tile with the fallback glyph (or the first letter).
  return (
    <span
      className={cn(
        tile,
        "bg-gradient-to-b from-neutral-700 to-neutral-900 text-neutral-100 ring-neutral-900/10 dark:from-neutral-800 dark:to-neutral-950 dark:ring-neutral-700",
        className,
      )}
      aria-label={`${name} logo`}
      role="img"
    >
      {Icon ? (
        <Icon className={cn("size-1/2", iconClassName)} />
      ) : (
        <span className="font-mono text-[0.6em] font-bold">{name.charAt(0)}</span>
      )}
    </span>
  )
}
