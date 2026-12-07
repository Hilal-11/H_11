"use client"
import { useEffect, useState } from "react"
import Image from "next/image"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import { ArrowUpRight } from "lucide-react"
import { cn } from "@/lib/utils"
import type { Product } from "./products-data"
import { ProjectLogo } from "./ProjectLogo"

/* ------------------------------------------------------------------ */
/* Screenshot viewer: browser frame + tabs, auto-advances until used   */
/* ------------------------------------------------------------------ */

export function ShotViewer({ product }: { product: Product }) {
  const [active, setActive] = useState(0)
  const [interacted, setInteracted] = useState(false)
  const [hovered, setHovered] = useState(false)
  const reduceMotion = useReducedMotion()
  const shot = product.shots[active]
  const href = product.live ?? product.repo
  const Preview = product.preview

  useEffect(() => {
    if (interacted || hovered || reduceMotion || product.shots.length < 2) return
    const t = setInterval(() => setActive((a) => (a + 1) % product.shots.length), 4500)
    return () => clearInterval(t)
  }, [interacted, hovered, reduceMotion, product.shots.length])

  const select = (i: number) => {
    setInteracted(true)
    setActive(i)
  }

  return (
    <div onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)} className="flex flex-col gap-3">
      {/* Browser frame */}
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Open ${product.name}`}
        className="group block overflow-hidden rounded-lg border border-neutral-300 bg-white shadow-[0_8px_30px_rgba(0,0,0,0.06)] dark:border-neutral-700 dark:bg-neutral-950"
      >
        <div className="flex items-center gap-3 border-b border-neutral-200 bg-neutral-100 px-3 py-2 dark:border-neutral-800 dark:bg-neutral-900">
          <span className="flex gap-1.5" aria-hidden>
            <span className="size-2.5 rounded-full bg-neutral-300 dark:bg-neutral-700" />
            <span className="size-2.5 rounded-full bg-neutral-300 dark:bg-neutral-700" />
            <span className="size-2.5 rounded-full bg-neutral-300 dark:bg-neutral-700" />
          </span>
          <span className="flex min-w-0 flex-1 items-center justify-center gap-1 truncate rounded-md bg-white px-2 py-0.5 font-mono text-[11px] text-neutral-500 dark:bg-neutral-950">
            <ProjectLogo
              name={product.name}
              logo={product.logo}
              Icon={product.Icon}
              className="mr-1 size-3.5 rounded-[3px] ring-0"
            />
            {product.domain}
            <ArrowUpRight className="size-3 opacity-0 transition-opacity group-hover:opacity-100" />
          </span>
          <span className="w-[42px]" aria-hidden />
        </div>

        <div className="relative aspect-[16/10] w-full overflow-hidden">
          {!shot && Preview && <Preview />}
          {shot && <AnimatePresence mode="popLayout" initial={false}>
            <motion.div
              key={shot.src}
              initial={{ opacity: 0, scale: 1.01 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.4, ease: "easeOut" }}
              className="absolute inset-0"
            >
              <Image
                src={shot.src}
                alt={shot.alt}
                fill
                sizes="(min-width: 1024px) 700px, 100vw"
                className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.015]"
              />
            </motion.div>
          </AnimatePresence>}
        </div>
      </a>

      {/* Tabs */}
      {product.shots.length > 1 && <div role="tablist" aria-label={`${product.name} screenshots`} className="flex flex-wrap gap-1.5">
        {product.shots.map((s, i) => (
          <button
            key={s.src}
            role="tab"
            aria-selected={i === active}
            onClick={() => select(i)}
            className={cn(
              "relative overflow-hidden rounded-md border px-2.5 py-1 font-sans text-xs font-medium transition-colors",
              i === active
                ? "border-neutral-900 bg-neutral-900 text-white dark:border-neutral-100 dark:bg-neutral-100 dark:text-neutral-900"
                : "border-neutral-300 bg-white text-neutral-600 hover:bg-neutral-100 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-400 dark:hover:bg-neutral-800"
            )}
          >
            {s.label}
            {/* progress bar while auto-playing */}
            {i === active && !interacted && !hovered && !reduceMotion && (
              <motion.span
                key={`p-${active}`}
                className="absolute inset-x-0 bottom-0 h-[2px] origin-left bg-orange-500"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 4.5, ease: "linear" }}
              />
            )}
          </button>
        ))}
      </div>}
    </div>
  )
}

