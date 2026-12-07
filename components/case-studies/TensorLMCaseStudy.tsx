import { A, B, Callout, Code, CodeBlock, Facts, H3, H4, LI, Lead, OL, P, Pipeline, Section, Stats, Table, UL } from "./prose"

const LINKS = {
  github: "https://github.com/Hilal-11/TesnorLM.io",
}

export const tensorLMMeta = {
  title: "TensorLM — Engineering Case Study",
  subtitle:
    "A multimodal RAG app in development: upload PDFs, papers and images and get grounded answers with citations, diagrams, math and interactive lessons. This write-up covers the ingestion pipeline every later feature reads from.",
}

export const tensorLMToc = [
  { id: "overview", label: "Overview" },
  { id: "goals", label: "Goals" },
  { id: "architecture", label: "Architecture" },
  { id: "stages", label: "The stage machine" },
  { id: "decisions", label: "Key decisions" },
  { id: "quality", label: "Testing and quality" },
  { id: "next", label: "Status and learnings" },
  { id: "references", label: "Links" },
]

export default function TensorLMCaseStudy() {
  return (
    <div className="space-y-14">
      <section id="overview" className="scroll-mt-24 space-y-6">
        <Lead>
          TensorLM turns a paper into something you can talk to. Upload a PDF and it becomes askable
          within seconds; minutes later it is fully enriched with figures, captions and page-accurate
          citations. A Next.js web app and a Python worker cooperate through one shared contract.
        </Lead>

        <div className="flex flex-wrap gap-2">
          <a
            href={LINKS.github}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-md border border-neutral-200 px-3 py-1.5 text-[13px] font-medium text-neutral-700 transition-colors hover:bg-neutral-100 dark:border-neutral-800 dark:text-neutral-300 dark:hover:bg-neutral-900"
          >
            Source code ↗
          </a>
        </div>

        <Stats
          items={[
            { value: "13", label: "pipeline stages, enforced in SQL" },
            { value: "2,000", label: "pages read per file" },
            { value: "≤10s", label: "target: 30-page PDF to Ready to ask" },
          ]}
        />

        <Facts
          rows={[
            ["Role", "Solo designer and full-stack engineer"],
            ["Timeline", "Started 18 Nov 2026 · in development"],
            ["Web", "Next.js 16, React 19, TypeScript, Vercel AI SDK (Claude + OpenAI), KaTeX, Mermaid"],
            ["Worker", "Python 3.12, FastAPI, Docling, RapidOCR, PyTorch — deployed as a Docker image"],
            ["Data", "Supabase Postgres + pgvector, Auth, Storage, Realtime, RLS"],
            ["Jobs", "Inngest (queue, retries, cancellation), Upstash Redis"],
            ["Models", "Claude for answers and figure captions, text-embedding-3-small (1536 dims)"],
          ]}
        />
      </section>

      <Section id="goals" title="Goals">
        <OL
          items={[
            <><B>Accepting:</B> nothing is rejected at upload except by size. The worker tries every path — route by real type, ask for a password, repair, OCR, batch huge files — before a source ends in <B>Couldn&apos;t read</B>, and then it says why.</>,
            <><B>Fast:</B> a 30-page text PDF is <B>Ready to ask</B> in ten seconds or less; the deep pass improves it in the background and swaps in atomically.</>,
            <><B>Reliable:</B> no lost jobs, no duplicated chunks, no orphaned files, no zombie runs.</>,
            <><B>Honest:</B> progress shows real counts (&quot;Reading page 18 of 42&quot;), never a fake percentage.</>,
            <><B>Citable:</B> every chunk keeps its pages and bounding boxes, so citations still resolve after the deep pass replaces the fast one.</>,
            <><B>Safe and private:</B> broken or hostile files fail cleanly; passwords, tokens and content never reach logs.</>,
          ]}
        />
      </Section>

      <Section id="architecture" title="Architecture">
        <Pipeline
          steps={[
            { title: "Browser", note: "type, size, SHA-256 in a Web Worker" },
            { title: "Next.js API", note: "auth, quota, duplicate check" },
            { title: "Supabase Storage", note: "TUS resumable upload" },
            { title: "Inngest", note: "queue, retries, cancel" },
            { title: "Python worker", note: "parse, OCR, figures, embed" },
          ]}
          caption="Postgres stage updates stream back to the source cards over Realtime"
        />
        <CodeBlock label="repository">{`apps/web/                 Next.js app: UI, API routes, queue functions
services/worker/          Python worker: the ingest-document function
contracts/ingestion.json  stage names, copy, errors, limits — shared by web and worker
supabase/migrations/      schema, pgvector, RLS, hybrid search, stage machine
docs/                     specs, backlog, progress log, verification reports`}</CodeBlock>
        <H3>One contract for two languages</H3>
        <P>
          Source types, stage names, allowed transitions, the words people see, error copy, limits and
          storage paths all live in <Code>contracts/ingestion.json</Code>. TypeScript and Python each
          load it, and a test checks the SQL transition function against it, so the web app, the worker
          and the database can&apos;t drift apart.
        </P>
      </Section>

      <Section id="stages" title="The stage machine">
        <P>
          Every source moves through a fixed set of stages. Text arrives first (the fast pass), so the
          source becomes askable quickly; the deep pass adds layout, OCR, figures and embeddings.
        </P>
        <CodeBlock label="text PDF">{`validating → parsing_fast → fast_ready → parsing_deep
           → (ocr for scanned pages) → reading_figures → indexing → ready`}</CodeBlock>
        <UL>
          <LI><B>Stale runs are ignored.</B> <Code>set_document_stage()</Code> does nothing unless the run is current and the move is in the transition table.</LI>
          <LI><B>Publishing is a function, not a move.</B> Only <Code>finalize_fast_pass()</Code> and <Code>finalize_ingest()</Code> make a source askable, so it is never half-written.</LI>
          <LI><B>A deep pass never takes an answer away.</B> If it fails after the fast pass, the source stays Ready with a notice instead of failing.</LI>
          <LI><B>Passwords wait, they don&apos;t fail.</B> A locked PDF pauses in <Code>needs_password</Code>; the password lives in Redis for 600 seconds and is deleted on first read.</LI>
        </UL>
        <Table
          head={["Limit", "Default"]}
          rows={[
            ["File size (the only upload rejection)", "50 MB"],
            ["Pages read per file", "2,000, then a notice"],
            ["Files per drop", "50 (3 upload in parallel)"],
            ["Parse time including OCR", "10 minutes"],
            ["Figures per document", "40, largest first"],
          ]}
        />
      </Section>

      <Section id="decisions" title="Key decisions">
        <H3>Fast pass, then deep pass</H3>
        <P>
          Full layout analysis with Docling takes time. Publishing plain text first lets people ask
          questions in seconds, and because chunks keep their page positions, citations made early still
          point to the right place after the richer version swaps in.
        </P>
        <H3>OCR only where it is needed</H3>
        <P>
          Scanned pages go through OCR; pages with a text layer don&apos;t. That keeps the common case
          fast and the worker&apos;s memory predictable.
        </P>
        <H3>Hybrid search in the database</H3>
        <P>
          Retrieval combines keyword and vector search inside Postgres (<Code>hybrid_search()</Code> on
          pgvector), next to the Row-Level Security that keeps each person&apos;s sources private.
        </P>
        <H3>A production-ready worker image</H3>
        <P>
          The worker is a multi-stage Docker image that pins every dependency, bakes in the Docling and
          OCR models so it starts offline, runs as a non-root user and exposes <Code>/health</Code> and{" "}
          <Code>/ready</Code> checks.
        </P>
      </Section>

      <Section id="quality" title="Testing and quality">
        <UL>
          <LI>Web: lint, typecheck, Vitest unit tests and a production build as the standard checks.</LI>
          <LI>Playwright end-to-end tests for signed-in and signed-out flows, with axe accessibility checks in light and dark themes.</LI>
          <LI>A database and RLS suite against a separate test project.</LI>
          <LI>Worker: pytest with fast unit tests, Docling integration tests and coverage.</LI>
          <LI>A design-system skill defines tokens, type roles and component states; components ship with tests for keyboard paths and contrast.</LI>
        </UL>
      </Section>

      <Section id="next" title="Status and learnings">
        <Callout>
          TensorLM is in active development. Ingestion is the current phase; cited answers, notes,
          lessons and quizzes build on top of what this pipeline writes.
        </Callout>
        <H4>What I learned</H4>
        <OL
          items={[
            <><B>Write the spec first.</B> A stage machine on paper settled questions that would have cost days in code.</>,
            <><B>Share contracts, not assumptions.</B> One JSON file kept TypeScript, Python and SQL in agreement.</>,
            <><B>Make the database the referee.</B> Transitions and publishing enforced in SQL can&apos;t be skipped by a buggy worker.</>,
            <><B>Honest progress builds trust.</B> Real counts and clear errors matter more than a smooth progress bar.</>,
          ]}
        />
      </Section>

      <Section id="references" title="Links">
        <UL>
          <LI><A href={LINKS.github}>Source code</A></LI>
          <LI><A href="https://github.com/docling-project/docling">Docling</A> · <A href="https://www.inngest.com/docs">Inngest</A> · <A href="https://github.com/pgvector/pgvector">pgvector</A></LI>
          <LI><A href="https://supabase.com/docs/guides/storage/uploads/resumable-uploads">Supabase resumable uploads (TUS)</A></LI>
        </UL>
      </Section>
    </div>
  )
}
