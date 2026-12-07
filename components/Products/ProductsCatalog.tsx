"use client"
import Link from "next/link"
import { ArrowDownRight, ArrowRight, ArrowUpRight, Check, Github } from "lucide-react"
import { PRODUCTS, type Product } from "@/components/Landing/Projects/products-data"
import { ShotViewer } from "@/components/Landing/Projects/ShotViewer"
import { ProjectLogo } from "@/components/Landing/Projects/ProjectLogo"
import { btnPrimary, btnSecondary } from "@/lib/button-styles"
import { cn } from "@/lib/utils"

// Same tonal steps as the home intro: one neutral hue, strongest to faintest.
const TONE = {
  title: "text-neutral-950 dark:text-white",
  body: "text-neutral-700 dark:text-neutral-300",
  support: "text-neutral-500 dark:text-neutral-400",
  detail: "text-neutral-400 dark:text-neutral-500",
}

const statusOf = (p: Product) => p.status ?? (p.live ? "Live" : "In development")

export default function ProductsCatalog() {
  const live = PRODUCTS.filter((p) => p.live).length
  const openSource = PRODUCTS.filter((p) => p.repo).length

  return (
    <>
      {/* ── Intro ── */}
      <header className="px-4 pb-10 md:px-6">
        <p className={cn("font-mono text-[11px] uppercase tracking-widest", TONE.detail)}>hilal_11 / products</p>
        <h1 className={cn("mt-3 font-mono text-4xl font-bold md:text-5xl", TONE.title)}>Products I build.</h1>
        <p className={cn("mt-4 max-w-2xl font-sans text-[15px] leading-relaxed", TONE.body)}>
          Real products, designed and built solo — from the first sketch to payments, analytics and the
          infrastructure behind them. Each one below has what it does, how it&apos;s built and where to try it.
        </p>
        <dl className="mt-6 flex flex-wrap gap-x-6 gap-y-2 font-mono text-xs">
          {[
            [PRODUCTS.length, "products"],
            [live, "live"],
            [openSource, "with public source"],
          ].map(([value, label]) => (
            <div key={label} className="flex items-baseline gap-1.5">
              <dt className={cn("text-sm font-bold", TONE.title)}>{value}</dt>
              <dd className={TONE.support}>{label}</dd>
            </div>
          ))}
        </dl>
      </header>

      {/* ── At a glance ── */}
      <section aria-labelledby="overview-heading" className="border-t border-neutral-300 dark:border-neutral-800">
        <div className="flex items-center justify-between px-4 py-3 md:px-6">
          <h2 id="overview-heading" className={cn("font-mono text-xs font-semibold uppercase tracking-widest", TONE.body)}>
            At a glance
          </h2>
          <span className={cn("font-mono text-[11px]", TONE.detail)}>jump to a product</span>
        </div>
        <ol className="divide-y divide-neutral-200 border-t border-neutral-200 dark:divide-neutral-800 dark:border-neutral-800">
          {PRODUCTS.map((p) => (
            <li key={p.id}>
              <a
                href={`#${p.id}`}
                className="group grid grid-cols-[1fr_auto] items-center gap-4 px-4 py-3 transition-colors hover:bg-neutral-100 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)_auto_auto] md:px-6 dark:hover:bg-neutral-900/60"
              >
                <span className="flex min-w-0 items-center gap-3">
                  <ProductIcon product={p} size="sm" />
                  <span className="min-w-0">
                    <span className={cn("block truncate font-sans text-[15px] font-semibold", TONE.title)}>{p.name}</span>
                    <span className={cn("block truncate font-sans text-xs", TONE.support)}>{p.tagline}</span>
                  </span>
                </span>
                <span className={cn("hidden truncate font-mono text-xs md:block", TONE.support)}>{p.category}</span>
                <span className="hidden md:block">
                  <StatusPill product={p} />
                </span>
                <span className={cn("flex items-center gap-2 font-mono text-xs", TONE.detail)}>
                  {p.year}
                  <ArrowDownRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
                </span>
              </a>
            </li>
          ))}
        </ol>
      </section>

      {/* ── Every product in full ── */}
      {PRODUCTS.map((p) => (
        <ProductDetail key={p.id} product={p} />
      ))}

      {/* ── Write-ups ── */}
      <section className="flex flex-col gap-3 border-t border-neutral-300 px-4 py-10 md:flex-row md:items-center md:justify-between md:px-6 dark:border-neutral-800">
        <div>
          <h2 className={cn("font-mono text-xl font-bold", TONE.title)}>How they were made</h2>
          <p className={cn("mt-1 font-sans text-sm", TONE.support)}>
            Case studies on the architecture, trade-offs and lessons behind each product.
          </p>
        </div>
        <Link href="/blogs" className={btnSecondary}>
          Read the case studies <ArrowRight className="size-4" />
        </Link>
      </section>
    </>
  )
}

function ProductDetail({ product: p }: { product: Product }) {
  const facts: [string, string | undefined][] = [
    ["Role", p.role],
    ["Timeline", p.timeline],
    ["Status", statusOf(p)],
    ["Category", p.category],
    ["Platforms", p.platforms],
    ["License", p.license],
  ]

  return (
    <section
      id={p.id}
      aria-labelledby={`${p.id}-heading`}
      className="scroll-mt-24 border-t border-neutral-300 dark:border-neutral-800"
    >
      {/* Title bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-5 md:px-6">
        <div className="flex min-w-0 items-center gap-3">
          <ProductIcon product={p} />
          <div className="min-w-0">
            <h2 id={`${p.id}-heading`} className={cn("font-sans text-2xl font-bold tracking-tight", TONE.title)}>
              {p.name}
            </h2>
            <p className={cn("font-sans text-sm", TONE.support)}>{p.tagline}</p>
          </div>
        </div>
        <div className={cn("flex items-center gap-2 font-mono text-[11px]", TONE.detail)}>
          <StatusPill product={p} />
          <span>{p.year}</span>
        </div>
      </div>

      {/* Screens + summary */}
      <div className="grid grid-cols-1 border-t border-neutral-200 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] dark:border-neutral-800">
        <div className="bg-neutral-100/60 p-3 md:p-6 lg:border-r lg:border-neutral-200 dark:bg-neutral-900/40 dark:lg:border-neutral-800">
          <ShotViewer product={p} />
        </div>

        <div className="flex flex-col gap-6 p-4 md:p-6">
          <p className={cn("font-sans text-[15px] leading-relaxed", TONE.body)}>{p.description}</p>

          <dl className="divide-y divide-neutral-200 border-y border-neutral-200 dark:divide-neutral-800 dark:border-neutral-800">
            {facts
              .filter((f): f is [string, string] => Boolean(f[1]))
              .map(([label, value]) => (
                <div key={label} className="grid grid-cols-[96px_1fr] gap-3 py-2.5">
                  <dt className={cn("font-mono text-[11px] uppercase tracking-wider", TONE.detail)}>{label}</dt>
                  <dd className={cn("font-sans text-[13px]", TONE.body)}>{value}</dd>
                </div>
              ))}
          </dl>

          <div className="mt-auto flex flex-wrap items-center gap-2">
            {p.live ? (
              <a href={p.live} target="_blank" rel="noopener noreferrer" className={btnPrimary}>
                Visit live site <ArrowUpRight className="size-4" />
              </a>
            ) : p.repo ? (
              <a href={p.repo} target="_blank" rel="noopener noreferrer" className={btnPrimary}>
                <Github className="size-4" /> View source
              </a>
            ) : null}
            <Link href={p.caseStudy} className={btnSecondary}>
              Case study <ArrowRight className="size-4" />
            </Link>
            {p.live && p.repo && (
              <a
                href={p.repo}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  "inline-flex items-center gap-1 px-1 py-1.5 font-sans text-sm font-medium underline decoration-neutral-300 underline-offset-[3px] hover:text-neutral-900 dark:decoration-neutral-600 dark:hover:text-white",
                  TONE.support,
                )}
              >
                <Github className="size-3.5" /> Source
              </a>
            )}
          </div>
        </div>
      </div>

      {/* What it does / how it's built */}
      <div className="grid grid-cols-1 border-t border-neutral-200 md:grid-cols-2 dark:border-neutral-800">
        <div className="p-4 md:border-r md:border-neutral-200 md:p-6 dark:md:border-neutral-800">
          <h3 className={cn("font-mono text-xs font-semibold uppercase tracking-widest", TONE.body)}>What it does</h3>
          <ul className="mt-4 flex flex-col gap-2.5">
            {p.features.map((f) => (
              <li key={f} className={cn("flex items-start gap-2.5 font-sans text-sm", TONE.body)}>
                <span className="mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-900">
                  <Check className="size-2.5" strokeWidth={3} />
                </span>
                {f}
              </li>
            ))}
          </ul>
        </div>

        <div className="border-t border-neutral-200 p-4 md:border-t-0 md:p-6 dark:border-neutral-800">
          <h3 className={cn("font-mono text-xs font-semibold uppercase tracking-widest", TONE.body)}>How it&apos;s built</h3>
          <ol className="mt-4 flex flex-col gap-3">
            {p.highlights.map((h, i) => (
              <li key={h} className="grid grid-cols-[24px_1fr] gap-2">
                <span className={cn("font-mono text-xs leading-5", TONE.detail)}>{String(i + 1).padStart(2, "0")}</span>
                <span className={cn("font-sans text-sm leading-relaxed", TONE.support)}>{h}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>

      {/* Stack */}
      <div className="flex flex-wrap items-center gap-1.5 border-t border-neutral-200 px-4 py-4 md:px-6 dark:border-neutral-800">
        <span className={cn("mr-2 font-mono text-[11px] uppercase tracking-widest", TONE.detail)}>Stack</span>
        {p.stack.map((t) => (
          <span
            key={t}
            className={cn(
              "rounded-md border border-neutral-200 bg-white px-2 py-0.5 font-mono text-[11px] dark:border-neutral-800 dark:bg-neutral-900",
              TONE.support,
            )}
          >
            {t}
          </span>
        ))}
      </div>
    </section>
  )
}

function ProductIcon({ product, size = "md" }: { product: Product; size?: "sm" | "md" }) {
  return (
    <ProjectLogo
      name={product.name}
      logo={product.logo}
      Icon={product.Icon}
      className={size === "sm" ? "size-8" : "size-11"}
    />
  )
}

function StatusPill({ product }: { product: Product }) {
  const status = statusOf(product)
  return (
    <span className="inline-flex items-center gap-1.5 rounded-md border border-neutral-300 px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-neutral-600 dark:border-neutral-700 dark:text-neutral-400">
      <span
        aria-hidden
        className={cn(
          "size-1.5 rounded-full",
          status === "Live" ? "bg-neutral-900 dark:bg-neutral-100" : "border border-neutral-500 bg-transparent",
        )}
      />
      {status}
    </span>
  )
}
