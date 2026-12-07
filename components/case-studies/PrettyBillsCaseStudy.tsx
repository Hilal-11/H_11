import { A, B, Callout, Code, Facts, Figure, H3, H4, LI, Lead, OL, P, Pipeline, Section, Stats, Table, UL } from "./prose"

/* ------------------------------------------------------------------ */
/* Links — update here if the live domain changes                      */
/* ------------------------------------------------------------------ */
const LINKS = {
  site: "https://pretty-bills-pro.vercel.app/",
  github: "https://github.com/Hilal-11/prettyBills.pro",
  roadmap: "https://github.com/Hilal-11/prettyBills.pro/issues/36",
}

const IMG = "/projects/prettybills"

export const prettyBillsMeta = {
  title: "PrettyBills — Product Case Study",
  subtitle:
    "Free, open-source GST invoicing for Indian freelancers and small businesses: a GST-ready invoice in 30 seconds, shared on WhatsApp and paid by UPI, with payments, receipts, quotes and credit notes tracked in one place.",
}

export const prettyBillsToc = [
  { id: "overview", label: "Overview" },
  { id: "problem", label: "Problem and goals" },
  { id: "product", label: "What it does" },
  { id: "architecture", label: "Architecture" },
  { id: "decisions", label: "Key decisions" },
  { id: "next", label: "Roadmap and learnings" },
  { id: "references", label: "Links" },
]

export default function PrettyBillsCaseStudy() {
  return (
    <div className="space-y-14">
      <section id="overview" className="scroll-mt-24 space-y-6">
        <Figure
          src={`${IMG}/landing.png`}
          alt="PrettyBills landing page: Pretty invoices. Paid faster."
          width={1293}
          height={938}
          caption="The PrettyBills landing page"
          priority
        />

        <Lead>
          PrettyBills is invoice software made for how business works in India. Open the editor, make
          a GST-ready invoice without signing up, share it on WhatsApp and get paid by UPI. Sign in
          later to save, sync and track every rupee.
        </Lead>

        <div className="flex flex-wrap gap-2">
          {[
            ["Live site", LINKS.site],
            ["Source code", LINKS.github],
          ].map(([label, href]) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-md border border-neutral-200 px-3 py-1.5 text-[13px] font-medium text-neutral-700 transition-colors hover:bg-neutral-100 dark:border-neutral-800 dark:text-neutral-300 dark:hover:bg-neutral-900"
            >
              {label} ↗
            </a>
          ))}
        </div>

        <Stats
          items={[
            { value: "9", label: "invoice templates, white or black page" },
            { value: "30s", label: "to a GST-ready invoice" },
            { value: "AGPL-3.0", label: "open source, self-hostable" },
          ]}
        />

        <Facts
          rows={[
            ["Role", "Solo founder, designer and full-stack engineer"],
            ["Timeline", "Started 24 Nov 2026 · in beta"],
            ["Web stack", "Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, shadcn/ui, Base UI, Motion"],
            ["Data & auth", "Supabase (Postgres, Auth, Row-Level Security), 11 SQL migrations"],
            ["State", "TanStack Query, Zustand, nuqs, IndexedDB for offline drafts"],
            ["Documents", "Playwright (HTML → PDF), qrcode for UPI"],
            ["Payments & email", "Razorpay (Pro plan), Resend"],
          ]}
        />
      </section>

      <Section id="problem" title="Problem and goals">
        <P>
          Most invoicing tools are built for someone else&apos;s tax system, hide basic features behind a
          paywall, or stamp a watermark on your bill. Indian freelancers end up making invoices in Word
          or Excel and chasing payments by hand.
        </P>
        <H4>Goals I set for the product</H4>
        <OL
          items={[
            <><B>GST done right:</B> CGST + SGST or IGST picked from the place of supply, HSN/SAC codes, Bill of Supply, reverse charge, TCS, TDS, round-off and the amount in words.</>,
            <><B>Get paid faster:</B> a scan-to-pay UPI QR with the exact amount due on every invoice.</>,
            <><B>No signup to start:</B> the editor works for anyone; an account only adds saving and tracking.</>,
            <><B>Free where it matters:</B> unlimited invoices and no watermark, forever.</>,
            <><B>Open source:</B> anyone can read the code, self-host it and improve it.</>,
          ]}
        />
      </Section>

      <Section id="product" title="What it does">
        <Figure
          src={`${IMG}/dashboard.webp`}
          alt="PrettyBills dashboard: outstanding, overdue, collected this month, charts and recent activity"
          width={1310}
          height={859}
          caption="Dashboard — client names blurred for this case study"
        />
        <Table
          head={["Area", "What it covers"]}
          rows={[
            ["Invoice editor", "Live A4 preview beside the form, drag to reorder items, per-line discounts, custom columns, undo/redo, autosave"],
            ["Templates", "Folio, Codex, Sumi, Bauhaus, Madhubani, Papyrus (thermal-printer strip), Ziggurat, Lotus and Fresco"],
            ["GST & tax", "Tax invoice or Bill of Supply, IGST or CGST + SGST, HSN/SAC, TCS, TDS, reverse charge"],
            ["Sharing", "Pixel-perfect PDFs, or a public link sent on WhatsApp or email"],
            ["Getting paid", "Full or partial payments (with TDS), each with a numbered receipt"],
            ["Quotes & credit notes", "Quote or proforma converts to an invoice in one click; numbered GST credit notes"],
            ["Tracking", "Dashboard, invoice table with custom views, column sums and CSV export, saved clients with GSTIN and balances"],
            ["Speed", "Command palette (Ctrl + K) and keyboard shortcuts everywhere; full dark mode"],
          ]}
        />
      </Section>

      <Section id="architecture" title="Architecture">
        <P>
          One Next.js 16 app on Vercel serves the landing page, the signed-in app, the API routes and
          public share pages for invoices, quotes, receipts and credit notes. Supabase Postgres is the
          source of truth, with Row-Level Security on every table.
        </P>
        <Pipeline
          steps={[
            { title: "Editor", note: "local-first, IndexedDB drafts" },
            { title: "Next.js 16 routes", note: "invoices, payments, billing, cron" },
            { title: "Supabase Postgres", note: "RLS, ledger, statuses" },
            { title: "Print pages → PDF", note: "Playwright renders HTML" },
          ]}
          caption="Drafts live in the browser first and sync once the person signs in"
        />
        <H3>Code layout</H3>
        <UL>
          <LI><Code>lib/invoice/</Code> — templates, totals, formatting, UPI and validation. <Code>totals.ts</Code> calculates every rupee and is covered by tests.</LI>
          <LI><Code>lib/billing/</Code> — money, GST/TDS, the ledger, statuses, quotes and credit notes.</LI>
          <LI><Code>lib/client/</Code> — the local-first store and sync.</LI>
          <LI><Code>app/i</Code>, <Code>q</Code>, <Code>r</Code>, <Code>cn</Code> — public share pages; <Code>app/print</Code> — print-ready pages used for PDFs.</LI>
          <LI><Code>config/features.ts</Code> — one switch per feature: <Code>live</Code>, <Code>soon</Code> or <Code>hidden</Code>.</LI>
        </UL>
      </Section>

      <Section id="decisions" title="Key decisions">
        <H3>Exact money math</H3>
        <P>
          Invoice totals combine discounts, IGST or CGST + SGST, TCS and round-off. Floating-point
          rounding errors are unacceptable on a tax document, so all money math goes through{" "}
          <Code>decimal.js</Code>, and the totals module has unit tests for the edge cases.
        </P>

        <H3>Sent invoices are never edited silently</H3>
        <P>
          Editing an invoice that was already sent creates a revised version instead of changing the
          original. The client&apos;s copy and the business&apos;s records always agree on what was issued.
        </P>

        <H3>PDFs from the same HTML people see</H3>
        <P>
          Each template renders on a print page, and Playwright turns that page into a PDF. The PDF
          matches the on-screen preview exactly, and a new template only has to be written once.
        </P>

        <H3>Feature flags in one file</H3>
        <P>
          Planned features (recurring invoices, team members, languages) appear in the interface as{" "}
          <B>Soon</B> from a single <Code>features.ts</Code>, so the roadmap is visible without shipping
          half-built screens.
        </P>

        <Callout>
          The core product stays free. A Pro plan (from ₹100/month, billed through Razorpay) adds
          conveniences such as emailing invoices with the PDF attached.
        </Callout>
      </Section>

      <Section id="next" title="Roadmap and learnings">
        <H4>Next on the roadmap</H4>
        <UL>
          <LI>Recurring invoices and automatic payment reminders</LI>
          <LI>Online payment links</LI>
          <LI>GST reports and GSTR-1 export</LI>
          <LI>Invoices in Hindi and other languages</LI>
          <LI>Team members, roles and a public API with keys</LI>
        </UL>
        <H4>What I learned</H4>
        <OL
          items={[
            <><B>Domain rules are the product.</B> Getting place of supply, TDS and round-off right matters more than any visual polish.</>,
            <><B>Let people start before they sign up.</B> Local-first drafts remove the biggest drop-off point.</>,
            <><B>Make records immutable once shared.</B> Revisions are simpler to reason about than edits.</>,
            <><B>Open source invites help.</B> Templates, translations and tax edge cases are natural first contributions.</>,
          ]}
        />
      </Section>

      <Section id="references" title="Links">
        <UL>
          <LI><A href={LINKS.site}>PrettyBills</A> · <A href={LINKS.github}>Source code</A> · <A href={LINKS.roadmap}>Roadmap issue</A></LI>
          <LI><A href="https://nextjs.org/docs/app">Next.js App Router</A></LI>
          <LI><A href="https://supabase.com/docs/guides/database/postgres/row-level-security">Supabase Row Level Security</A></LI>
          <LI><A href="https://playwright.dev/docs/api/class-page#page-pdf">Playwright page.pdf()</A></LI>
        </UL>
      </Section>
    </div>
  )
}
