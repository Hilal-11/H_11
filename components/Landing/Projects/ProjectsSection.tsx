"use client"
import { useState, type ReactNode } from "react"
import Link from "next/link"
import { motion } from "motion/react"
import { ArrowRight, ArrowUpRight, Check, ChevronDown, Github } from "lucide-react"
import { PRODUCTS, type Product } from "./products-data"
import { ShotViewer } from "./ShotViewer"
import { ProjectLogo } from "./ProjectLogo"
import { cn } from "@/lib/utils"
import { btnPrimary, btnSecondary } from "@/lib/button-styles"

// Below lg only the first few cards show until "See more" is pressed.
const MOBILE_VISIBLE = 3

/* ------------------------------------------------------------------ */
/* Shared styles — same button look as the rest of the site            */
/* ------------------------------------------------------------------ */

const primaryBtn = btnPrimary
const secondaryBtn = btnSecondary

/* ------------------------------------------------------------------ */
/* Section                                                             */
/* ------------------------------------------------------------------ */

function ProjectsSection() {
  const [showAll, setShowAll] = useState(false)
  return (
    <section className="relative w-full border border-neutral-300 px-4 pb-10 dark:border-neutral-800">
      <div className="flex flex-col gap-4 px-1 py-6 md:flex-row md:items-end md:justify-between md:px-5">
        <div>
          <h2 className="text-left font-mono text-4xl font-bold md:text-5xl">Products I build.</h2>
          <p className="mt-2 max-w-xl font-sans text-sm font-medium text-neutral-500 dark:text-neutral-400">
            Real products, designed and built solo — from the first commit to payments, analytics and
            admin tooling. Open one to see it live, or read how it was made.
          </p>
        </div>
        <Link
          href="/products"
          className="group inline-flex shrink-0 items-center gap-1 font-sans text-sm font-medium text-neutral-700 dark:text-neutral-300"
        >
          All projects
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
        </Link>
      </div>

      <div className="flex flex-col gap-6">
        {PRODUCTS.map((product, i) => (
          <ProductCard
            key={product.id}
            product={product}
            className={cn(!showAll && i >= MOBILE_VISIBLE && "hidden lg:block")}
          />
        ))}
      </div>

      {PRODUCTS.length > MOBILE_VISIBLE && (
        <div className="mt-6 flex justify-center lg:hidden">
          <button
            type="button"
            onClick={() => setShowAll((v) => !v)}
            aria-expanded={showAll}
            className={btnSecondary}
          >
            {showAll ? "Show less" : `See ${PRODUCTS.length - MOBILE_VISIBLE} more projects`}
            <ChevronDown className={cn("size-4 transition-transform", showAll && "rotate-180")} />
          </button>
        </div>
      )}
    </section>
  )
}

export default ProjectsSection

/* ------------------------------------------------------------------ */
/* Product card                                                        */
/* ------------------------------------------------------------------ */

function ProductCard({ product, className }: { product: Product; className?: string }) {
  // Below lg the features and stack are tucked behind "Read more" to keep cards short.
  const [showDetails, setShowDetails] = useState(false)

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={cn("overflow-hidden rounded-md border border-neutral-300 bg-white dark:border-neutral-800 dark:bg-neutral-950", className)}
    >
      {/* Header strip */}
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-neutral-300 px-4 py-3 md:px-6 dark:border-neutral-800">
        <div className="flex min-w-0 items-center gap-3">
          <ProjectLogo name={product.name} logo={product.logo} Icon={product.Icon} className="size-9" />
          <div className="min-w-0">
            <h3 className="font-sans text-lg font-bold leading-tight text-neutral-900 dark:text-neutral-100">
              {product.name}
            </h3>
            <p className="truncate font-sans text-[13px] text-neutral-500">{product.tagline}</p>
          </div>
        </div>
        <div className="flex items-center gap-2 font-mono text-[11px] text-neutral-500">
          {product.status && (
            <span className="rounded-md border border-neutral-300 px-1.5 py-0.5 uppercase tracking-wider dark:border-neutral-700">
              {product.status}
            </span>
          )}
          <span>{product.year}</span>
        </div>
      </header>

      {/* Screenshot left (narrow), details right (wide) — keeps every card compact */}
      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div className="bg-neutral-50 p-3 md:p-5 dark:bg-neutral-900/40">
          <ShotViewer product={product} />
        </div>

        <div className="flex flex-col gap-6 border-neutral-300 p-5 md:p-6 lg:border-l dark:border-neutral-800">
          <p className="font-sans text-[15px] leading-relaxed text-neutral-600 dark:text-neutral-400">
            {product.description}
          </p>

          <div id={`${product.id}-details`} className={cn("flex-col gap-6 lg:flex", showDetails ? "flex" : "hidden")}>
            <ul className="flex flex-col gap-2.5">
              {product.features.map((f) => (
                <li key={f} className="flex items-start gap-2.5 font-sans text-sm text-neutral-700 dark:text-neutral-300">
                  <span className="mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-900">
                    <Check className="size-2.5" strokeWidth={3} />
                  </span>
                  {f}
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-1.5">
              {product.stack.map((t) => (
                <span
                  key={t}
                  className="rounded-md border border-neutral-200 bg-neutral-50 px-2 py-0.5 font-mono text-[11px] text-neutral-600 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-400"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={() => setShowDetails((v) => !v)}
            aria-expanded={showDetails}
            aria-controls={`${product.id}-details`}
            className="-mt-2 inline-flex w-fit items-center gap-1 font-sans text-sm font-medium text-neutral-600 underline decoration-neutral-300 underline-offset-[3px] hover:text-neutral-900 lg:hidden dark:text-neutral-400 dark:decoration-neutral-600 dark:hover:text-neutral-100"
          >
            {showDetails ? "Show less" : "Read more"}
            <ChevronDown className={cn("size-4 transition-transform", showDetails && "rotate-180")} />
          </button>

          <div className="mt-auto flex flex-wrap items-center gap-2 pt-1">
            {product.live ? (
              <a href={product.live} target="_blank" rel="noopener noreferrer" className={primaryBtn}>
                Visit live site <ArrowUpRight className="size-4" />
              </a>
            ) : product.repo ? (
              <a href={product.repo} target="_blank" rel="noopener noreferrer" className={primaryBtn}>
                <Github className="size-4" /> View source
              </a>
            ) : null}
            <Link href={product.caseStudy} className={secondaryBtn}>
              Read case study <ArrowRight className="size-4" />
            </Link>
            {product.secondary && <TextLink href={product.secondary.href}>{product.secondary.label}</TextLink>}
            {product.live && product.repo && (
              <TextLink href={product.repo}>
                <Github className="size-3.5" /> Source
              </TextLink>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  )
}

function TextLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1 px-1 py-1.5 font-sans text-sm font-medium text-neutral-600 underline decoration-neutral-300 underline-offset-[3px] hover:text-neutral-900 dark:text-neutral-400 dark:decoration-neutral-600 dark:hover:text-neutral-100"
    >
      {children}
    </a>
  )
}

