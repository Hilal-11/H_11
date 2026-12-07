import type { ComponentType } from "react"
import { BrainCircuit, Check, Link2, Paintbrush, ReceiptText, Terminal } from "lucide-react"
import { cn } from "@/lib/utils"

/* ------------------------------------------------------------------ */
/* Data                                                                */
/* ------------------------------------------------------------------ */

export interface Shot {
  label: string
  src: string
  alt: string
}

export interface Product {
  id: string
  index: string
  name: string
  domain: string
  tagline: string
  description: string
  /** App icon in /public/projects. Falls back to `Icon` when missing. */
  logo?: string
  Icon: ComponentType<{ className?: string }>
  year: string
  /** Shown next to the year, e.g. "Beta" or "In development". */
  status?: string
  /** Omit for projects without a public deployment — the card leads with the source code instead. */
  live?: string
  repo?: string
  caseStudy: string
  secondary?: { label: string; href: string }
  features: string[]
  stack: string[]
  // ── Detail fields, shown on the /products page ──
  category: string
  role: string
  timeline: string
  platforms: string
  license?: string
  /** Engineering decisions worth calling out — the "how", where features are the "what". */
  highlights: string[]
  shots: Shot[]
  /** Rendered in the browser frame when there are no screenshots. */
  preview?: ComponentType
}

const LK = "/case-studies/lokalhost-case-study"
const SN = "/case-studies/snaplnk-case-study"
const PB = "/projects/prettybills"
const SL = "/projects/sloplessui"

export const PRODUCTS: Product[] = [
  {
    id: "lokalhost",
    index: "01",
    name: "Lokalhost.io",
    domain: "lokalhost-io-eta.vercel.app",
    tagline: "A UI ecosystem for web & mobile — installable from the CLI.",
    description:
      "A shadcn-compatible component registry, a React Native + Flutter mobile kit, web templates and design kits, with a Pro tier billed in INR through Razorpay.",
    logo: "/projects/localhosticon.svg",
    Icon: Terminal,
    year: "2026",
    live: "https://lokalhost-io-eta.vercel.app/",
    caseStudy: "/blogs/lokalhost_ui",
    secondary: { label: "Docs & CLI", href: "https://lokalhost-io-eta.vercel.app/docs" },
    features: [
      "One-command install with npx shadcn add",
      "Live preview, code, props and install tabs for every component",
      "52 mobile items for React Native and Flutter",
      "Monthly and yearly Pro plans with idempotent Razorpay billing",
    ],
    stack: ["Next.js 15", "React 19", "TypeScript", "Tailwind v4", "Supabase", "Razorpay", "Fumadocs"],
    category: "UI ecosystem · Developer tools",
    role: "Solo founder, designer & full-stack engineer",
    timeline: "Jun 2026 — Nov 2026",
    platforms: "Web (React / Next.js) · React Native · Flutter",
    highlights: [
      "Registry served from /r/*.json with immutable caching, so npx shadcn add installs any component with its dependencies",
      "Payment grants go through security-definer Postgres functions with a per-user advisory lock and ON CONFLICT guards — a verify call and a webhook can never grant access twice",
      "Provider-agnostic billing layer on Razorpay for monthly and yearly INR plans, with yearly access stacking after the current period",
      "Docs in Fumadocs (MDX) with Shiki highlighting; 420+ source files across 15 merged pull requests",
    ],
    shots: [
      { label: "Landing", src: `${LK}/landing-hero.png`, alt: "Lokalhost.io landing page" },
      { label: "Components", src: `${LK}/docs-overview.png`, alt: "Lokalhost.io component docs overview" },
      { label: "Mobile kit", src: `${LK}/mobile-overview.png`, alt: "Lokalhost.io mobile UI kit" },
      { label: "Docs", src: `${LK}/code-block-package-managers.png`, alt: "Component page with package manager switcher" },
      { label: "Pricing", src: `${LK}/pricing.png`, alt: "Lokalhost.io pricing plans" },
    ],
  },
  {
    id: "prettybills",
    index: "02",
    name: "PrettyBills",
    domain: "pretty-bills-pro.vercel.app",
    tagline: "Free GST invoicing for Indian freelancers and small businesses.",
    description:
      "Make a GST-ready invoice in 30 seconds, share it on WhatsApp and get paid by UPI — then track every payment, receipt, quote and credit note in one place. Open source under AGPL-3.0.",
    logo: "/projects/prettybillsicon.png",
    Icon: ReceiptText,
    year: "2026",
    status: "Beta",
    live: "https://pretty-bills-pro.vercel.app/",
    repo: "https://github.com/Hilal-11/prettyBills.pro",
    caseStudy: "/blogs/prettybills",
    features: [
      "Live A4 editor with 9 templates, undo/redo and autosave",
      "GST done right: CGST + SGST or IGST, HSN/SAC, TDS, TCS, reverse charge",
      "Scan-to-pay UPI QR and pixel-perfect PDFs rendered with Playwright",
      "Payments, receipts, quotes, credit notes and invoice revisions",
    ],
    stack: ["Next.js 16", "React 19", "TypeScript", "Supabase", "TanStack Query", "decimal.js", "Playwright", "Razorpay"],
    category: "Invoicing · Fintech for small business",
    role: "Solo founder, designer & full-stack engineer",
    timeline: "Nov 2026 — Present",
    platforms: "Web · works without an account",
    license: "AGPL-3.0",
    highlights: [
      "All money math runs through decimal.js, and the totals module is unit-tested for GST, TDS and round-off edge cases",
      "Editing a sent invoice creates a revision instead of silently changing what the client received",
      "Templates render as print pages and Playwright turns them into PDFs, so the PDF matches the on-screen preview exactly",
      "Local-first drafts in IndexedDB sync to Supabase after sign-in; one features.ts switch per feature (live, soon, hidden)",
    ],
    shots: [
      { label: "Landing", src: `${PB}/landing.png`, alt: "PrettyBills landing page" },
      { label: "Dashboard", src: `${PB}/dashboard.webp`, alt: "PrettyBills dashboard with outstanding, overdue and collected totals" },
    ],
  },
  {
    id: "sloplessui",
    index: "03",
    name: "SloplessUI",
    domain: "slopless-ui-skills.vercel.app",
    tagline: "Design skills for AI coding agents.",
    description:
      "Open-source design skills your coding agent loads while it writes UI, so screens stop looking generic: no purple gradients, no cards inside cards, no emoji standing in for icons.",
    logo: "/projects/sloplessuiicon.webp",
    Icon: Paintbrush,
    year: "2026",
    status: "Preview",
    live: "https://slopless-ui-skills.vercel.app/",
    repo: "https://github.com/Hilal-11/slopless-ui-skills",
    caseStudy: "/blogs/sloplessui",
    features: [
      "A skill is rules, tokens, examples and a self-check the agent runs",
      "Your DESIGN.md overrides the skill's accent, fonts and radius",
      "Catalog of 76 UI styles in 13 categories, each with live previews",
      "Setup guides for 7 coding agents and 9 web frameworks",
    ],
    stack: ["Next.js 16", "React 19", "Tailwind CSS 4", "Fumadocs", "Zod", "Turborepo", "pnpm"],
    category: "AI developer tooling · Design systems",
    role: "Creator, designer & engineer",
    timeline: "Nov 2026 — Present",
    platforms: "Claude Code · Cursor · Copilot · Windsurf · Codex · Gemini CLI · Cline",
    license: "MIT",
    highlights: [
      "A skill is a folder: SKILL.md rules, skill.yaml metadata, token and component references, examples and evals",
      "Project values in DESIGN.md override the skill's defaults — the rules stay, the brand stays yours",
      "pnpm + Turborepo monorepo: the Next.js 16 site with Fumadocs, plus Zod schemas for skill.yaml and slopless.config.json",
      "The site follows its own Devtool Noir skill, so the product is also its first showcase",
    ],
    shots: [
      { label: "Landing", src: `${SL}/landing.png`, alt: "SloplessUI landing page" },
      { label: "Agent session", src: `${SL}/agent-session.png`, alt: "An agent fixing a plan card with the Devtool Noir skill" },
      { label: "Docs", src: `${SL}/docs.png`, alt: "SloplessUI documentation" },
    ],
  },
  {
    id: "snaplnk",
    index: "04",
    name: "Snaplnk.io",
    domain: "snaplnk-gold.vercel.app",
    tagline: "Short links, QR codes, analytics and link-in-bio — in one place.",
    description:
      "A URL shortener with auto-generated QR codes, privacy-safe click analytics, a no-code bio page builder and a secured admin panel with first-party product analytics.",
    logo: "/projects/snaplinklogo.svg",
    Icon: Link2,
    year: "2026",
    live: "https://snaplnk-gold.vercel.app",
    caseStudy: "/blogs/snaplnk",
    secondary: { label: "Example bio page", href: "https://snaplnk-gold.vercel.app/@hilal" },
    features: [
      "Custom aliases, tags, expiry and automatic QR codes",
      "Click analytics by device, browser, country and referrer",
      "Free link-in-bio builder with templates and live preview",
      "Admin panel with KPIs, CSV exports and an audit log",
    ],
    stack: ["Next.js 16", "React 19", "TypeScript", "Supabase", "Upstash Redis", "Cloudinary", "Vitest"],
    category: "Link management · Analytics",
    role: "Solo founder, designer & full-stack engineer",
    timeline: "Jul 2026 — Nov 2026",
    platforms: "Web · mobile-friendly bio pages",
    highlights: [
      "Clicks are logged after the response with after(), so the 302 redirect is never slowed down",
      "Device, browser, OS, geo and referrer are recorded with hashed, daily-salted IPs — never raw addresses",
      "Ownership enforced in the database with Row-Level Security and RPC functions; bio events in monthly partitions",
      "Upstash Redis rate limits with an explicit outage policy; 14 Vitest suites (~97 tests) plus RLS test scripts",
    ],
    shots: [
      { label: "Landing", src: `${SN}/landing-hero.png`, alt: "Snaplnk.io landing page" },
      { label: "Dashboard", src: `${SN}/dashboard.png`, alt: "Snaplnk.io dashboard" },
      { label: "Analytics", src: `${SN}/analytics.png`, alt: "Snaplnk.io analytics" },
      { label: "Bio pages", src: `${SN}/bio-pages.png`, alt: "Snaplnk.io bio page templates" },
      { label: "Admin", src: `${SN}/admin-overview-redacted.png`, alt: "Snaplnk.io admin overview" },
    ],
  },
  {
    id: "tensorlm",
    index: "05",
    name: "TensorLM",
    domain: "github.com/Hilal-11/TesnorLM.io",
    tagline: "Upload any paper. Understand it deeply.",
    description:
      "A multimodal RAG app: upload PDFs, papers and images and get grounded answers with citations, diagrams, math and interactive lessons. A Next.js app and a Python worker share one ingestion contract.",
    Icon: BrainCircuit,
    year: "2026",
    status: "In development",
    repo: "https://github.com/Hilal-11/TesnorLM.io",
    caseStudy: "/blogs/tensorlm",
    features: [
      "Resumable uploads with SHA-256 duplicate checks in a Web Worker",
      "Docling parsing, OCR only for scanned pages, captioned figures",
      "Hybrid search on pgvector with page- and box-level citations",
      "Live progress from a 13-stage pipeline enforced in Postgres",
    ],
    stack: ["Next.js 16", "Python", "FastAPI", "Supabase pgvector", "Inngest", "Docling", "Claude API", "Vercel AI SDK"],
    category: "AI · Retrieval-augmented learning",
    role: "Solo designer & full-stack engineer",
    timeline: "Nov 2026 — Present",
    platforms: "Web · Python worker on Docker",
    highlights: [
      "One contracts/ingestion.json defines stages, copy, errors and limits for TypeScript, Python and SQL alike",
      "Fast pass publishes text in seconds; the deep pass (Docling, OCR, figures, embeddings) swaps in atomically",
      "Stage transitions and publishing are enforced in Postgres, so a stale or buggy worker run can't corrupt a source",
      "Playwright + axe end-to-end tests, an RLS suite against a test project, and pytest for the worker",
    ],
    shots: [],
    preview: TensorPipelinePreview,
  },
]


/* ------------------------------------------------------------------ */
/* TensorLM has no public deployment yet: show its ingestion pipeline  */
/* (stage names from the repo's ingestion contract) instead of a shot  */
/* ------------------------------------------------------------------ */

const TENSOR_STAGES = [
  { stage: "uploading", detail: "TUS resumable upload" },
  { stage: "queued", detail: "Inngest · 2 runs per person" },
  { stage: "validating", detail: "type, size, password, repair" },
  { stage: "parsing_fast", detail: "text first — askable in seconds" },
  { stage: "fast_ready", detail: "Ready to ask" },
  { stage: "parsing_deep", detail: "Docling layout · OCR for scans" },
  { stage: "reading_figures", detail: "captions from a vision model" },
  { stage: "indexing", detail: "chunks + embeddings → pgvector" },
  { stage: "ready", detail: "swapped in atomically" },
]

function TensorPipelinePreview() {
  return (
    <div className="absolute inset-0 flex flex-col bg-white p-4 font-mono text-[11px] sm:p-5 dark:bg-neutral-950">
      <div className="mb-3 flex items-center justify-between text-neutral-400">
        <span>ingest-document · attention-is-all-you-need.pdf</span>
        <span className="hidden sm:inline">Reading page 18 of 42</span>
      </div>
      <ol className="flex flex-1 flex-col justify-between">
        {TENSOR_STAGES.map(({ stage, detail }, i) => {
          const done = i < 6
          const current = i === 6
          return (
            <li key={stage} className="flex items-center gap-3">
              <span
                className={cn(
                  "flex size-3.5 shrink-0 items-center justify-center rounded-full border",
                  done && "border-neutral-900 bg-neutral-900 dark:border-neutral-100 dark:bg-neutral-100",
                  current && "border-neutral-900 dark:border-neutral-100",
                  !done && !current && "border-neutral-300 dark:border-neutral-700"
                )}
              >
                {done && <Check className="size-2 text-white dark:text-neutral-900" strokeWidth={4} />}
                {current && <span className="size-1.5 animate-pulse rounded-full bg-neutral-900 dark:bg-neutral-100" />}
              </span>
              <span
                className={cn(
                  "w-28 shrink-0 sm:w-32",
                  done || current ? "text-neutral-900 dark:text-neutral-100" : "text-neutral-400 dark:text-neutral-600"
                )}
              >
                {stage}
              </span>
              <span className="truncate text-neutral-500">{detail}</span>
            </li>
          )
        })}
      </ol>
    </div>
  )
}
