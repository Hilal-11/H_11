import { A, B, Callout, Code, CodeBlock, Facts, Figure, H3, H4, LI, Lead, OL, P, Section, Stats, Table, UL } from "./prose"

/* ------------------------------------------------------------------ */
/* Links — update here if the live domain changes                      */
/* ------------------------------------------------------------------ */
const SITE = "https://slopless-ui-skills.vercel.app"
const LINKS = {
  site: SITE,
  docs: `${SITE}/docs`,
  skills: `${SITE}/skills`,
  showcase: `${SITE}/showcase`,
  github: "https://github.com/Hilal-11/slopless-ui-skills",
}

const IMG = "/projects/sloplessui"

export const sloplessMeta = {
  title: "SloplessUI — Product Case Study",
  subtitle:
    "Open-source design skills for AI coding agents. The agent reads them while it writes UI, so screens stop looking generic: no purple gradients, no cards inside cards, no emoji standing in for icons.",
}

export const sloplessToc = [
  { id: "overview", label: "Overview" },
  { id: "problem", label: "Problem" },
  { id: "idea", label: "The idea: skills" },
  { id: "product", label: "Website, catalog and docs" },
  { id: "architecture", label: "Architecture" },
  { id: "next", label: "Status and roadmap" },
  { id: "references", label: "Links" },
]

export default function SloplessUICaseStudy() {
  return (
    <div className="space-y-14">
      <section id="overview" className="scroll-mt-24 space-y-6">
        <Figure
          src={`${IMG}/landing.png`}
          alt="SloplessUI landing page: Your AI writes code. We make it look designed."
          width={1868}
          height={1069}
          caption="The SloplessUI landing page with before / after comparisons"
          priority
        />

        <Lead>
          SloplessUI gives AI coding agents design skills. You describe the feature; the skill handles
          spacing, type, colour and states, so the screen the agent writes looks designed instead of
          generated.
        </Lead>

        <div className="flex flex-wrap gap-2">
          {[
            ["Live site", LINKS.site],
            ["Docs", LINKS.docs],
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
            { value: "76", label: "UI styles in 13 categories" },
            { value: "7", label: "coding agents with setup guides" },
            { value: "MIT", label: "free and open source" },
          ]}
        />

        <Facts
          rows={[
            ["Role", "Creator, designer and engineer"],
            ["Timeline", "Started 29 Nov 2026 · in preview"],
            ["Monorepo", "pnpm workspaces + Turborepo, Node.js 22"],
            ["Website", "Next.js 16, React 19, Tailwind CSS 4, Fumadocs (MDX)"],
            ["Packages", "Zod schemas for skill.yaml and slopless.config.json; the slopless CLI (planned)"],
            ["Agents", "Claude Code, Cursor, GitHub Copilot, Windsurf, Codex, Gemini CLI, Cline"],
          ]}
        />
      </section>

      <Section id="problem" title="Problem">
        <P>
          Ask an AI agent for a landing page and you can usually guess the result before it renders: a
          purple-to-pink gradient, rounded cards with shadows, everything centred, and a different
          spacing scale on every screen. Describing good design in every prompt doesn&apos;t scale, and
          the agent forgets it on the next screen anyway.
        </P>
      </Section>

      <Section id="idea" title="The idea: skills">
        <P>
          A <B>skill</B> is a small folder of design rules, tokens, examples and a self-check. The agent
          loads it while it writes UI, so the rules apply to every screen without repeating them.
        </P>
        <CodeBlock label=".claude/skills/devtool-noir/">{`SKILL.md          rules the agent reads first
skill.yaml        metadata: name, platforms, tokens
references/       tokens, components, layouts, motion, mobile
examples/         tokens.css (Tailwind v4) and components.tsx
evals/            prompts used to test the skill`}</CodeBlock>
        <P>
          The project keeps control. A <Code>DESIGN.md</Code> in the project root sets the accent, fonts
          and radius, and those values override the skill&apos;s defaults. The rules stay; the values
          become yours.
        </P>
        <Figure
          src={`${IMG}/agent-session.png`}
          alt="An agent reads the Devtool Noir skill, finds six problems in a plan card and fixes them"
          width={1769}
          height={1071}
          caption="Illustrative agent session: the skill's rules catch six problems in one component"
        />
        <H3>Works with any agent</H3>
        <Table
          head={["Agent", "Where the skill goes"]}
          rows={[
            ["Claude Code", <Code key="c">.claude/skills/devtool-noir/</Code>],
            ["Cursor", <Code key="c">.cursor/rules/devtool-noir.mdc</Code>],
            ["GitHub Copilot", <Code key="c">.github/instructions/devtool-noir.instructions.md</Code>],
            ["Windsurf", <Code key="c">.windsurf/rules/devtool-noir.md</Code>],
            ["Codex / Gemini CLI", <>A section in <Code>AGENTS.md</Code> / <Code>GEMINI.md</Code></>],
            ["Cline", <Code key="c">.clinerules/devtool-noir.md</Code>],
          ]}
        />
      </Section>

      <Section id="product" title="Website, catalog and docs">
        <P>
          The website explains the idea and lets people browse before they install anything.
        </P>
        <UL>
          <LI><B>Skill catalog:</B> 76 UI styles in 13 categories, from Minimal and Swiss to Glassmorphism, Neo-brutalism, Editorial and Dense dashboards, each with live previews, tokens and rules.</LI>
          <LI><B>Showcase:</B> every style rendered as a landing page, dashboard, store, article and app.</LI>
          <LI><B>Docs:</B> quickstart, concepts (skill layers, design profile, what counts as slop), and guides for seven agents and nine web frameworks.</LI>
        </UL>
        <Figure
          src={`${IMG}/docs.png`}
          alt="SloplessUI documentation introduction page"
          width={1894}
          height={1071}
          caption="Docs built with Fumadocs, styled by the project's own Devtool Noir skill"
        />
      </Section>

      <Section id="architecture" title="Architecture">
        <CodeBlock label="repository layout">{`.claude/skills/          skill sources (Devtool Noir today)
apps/web/                the website: landing, docs, catalog, showcase, pricing
  content/docs/          every docs page, as MDX
  lib/styles/            the 76-style catalog: tokens, rules, status
packages/
  schema/                Zod schemas for skill.yaml and slopless.config.json
  cli/                   the slopless CLI
DESIGN.md                design rules for this repository's own UI`}</CodeBlock>
        <P>
          The site eats its own cooking: its interface follows the repository&apos;s own{" "}
          <Code>DESIGN.md</Code> and the Devtool Noir skill.
        </P>
      </Section>

      <Section id="next" title="Status and roadmap">
        <Callout>
          SloplessUI is in preview. Devtool Noir is the first complete skill; each of the other 75
          styles is an open contribution.
        </Callout>
        <H4>Planned</H4>
        <UL>
          <LI>The <Code>slopless</Code> CLI: <Code>init</Code>, <Code>add</Code>, <Code>list</Code>, <Code>update</Code></LI>
          <LI>Schema validation, a compiler, <Code>slopless audit</Code> and an MCP server</LI>
          <LI>iOS and Android skills</LI>
        </UL>
        <H4>What I learned</H4>
        <OL
          items={[
            <><B>Rules beat adjectives.</B> &quot;Spacing on a 4px scale&quot; changes output; &quot;make it clean&quot; doesn&apos;t.</>,
            <><B>A self-check closes the loop.</B> Asking the agent to grade its own screen against the skill catches most slips.</>,
            <><B>Separate rules from values.</B> Teams accept shared rules when their own brand values still win.</>,
            <><B>Ship the smallest real thing.</B> One complete skill teaches more than 76 half-written ones.</>,
          ]}
        />
      </Section>

      <Section id="references" title="Links">
        <UL>
          <LI><A href={LINKS.site}>SloplessUI</A> · <A href={LINKS.skills}>Skill catalog</A> · <A href={LINKS.showcase}>Showcase</A> · <A href={LINKS.github}>Source code</A></LI>
          <LI><A href="https://docs.anthropic.com/en/docs/claude-code/skills">Claude Code skills</A></LI>
          <LI><A href="https://fumadocs.dev/">Fumadocs</A> · <A href="https://turbo.build/repo/docs">Turborepo</A></LI>
        </UL>
      </Section>
    </div>
  )
}
