"use client"
import { useState, useMemo, useCallback, useEffect } from 'react'
import { createPortal } from 'react-dom'
import { cn } from '@/lib/utils'
import { CONTRIBUTIONS_GITHUB } from '../../config/GeneralConfigH_11'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Pattern } from '@/components/magicui/pixel-pattern'

// ─── Types ────────────────────────────────────────────────────────────────────
type Contribution = { date: string; count: number; level: 0 | 1 | 2 | 3 | 4 }
type TooltipState  = { visible: boolean; x: number; y: number; contribution: Contribution | null }

// ─── Constants ────────────────────────────────────────────────────────────────
const MONTH_LABELS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']
const BLOCK = 12
const GAP   = 3
const DAY_OFFSET = 28
const GITHUB_URL = 'https://github.com/Hilal-11'
const GITHUB_USERNAME = 'Hilal-11'

// Monochrome scale that follows the theme: darker = more in light mode, brighter = more in dark mode.
const LEVEL_COLORS: Record<number, string> = {
  0: 'bg-neutral-200/70 dark:bg-neutral-800/60',
  1: 'bg-neutral-300    dark:bg-neutral-700',
  2: 'bg-neutral-400    dark:bg-neutral-500',
  3: 'bg-neutral-600    dark:bg-neutral-300',
  4: 'bg-neutral-900    dark:bg-neutral-50',
}

// ─── Helpers ─────────────────────────────────────────────────────────────────
function buildWeeks(contributions: Contribution[]): (Contribution | null)[][] {
  if (!contributions.length) return []
  const startPad = new Date(contributions[0].date).getDay()
  const cells: (Contribution | null)[] = [...Array(startPad).fill(null), ...contributions]
  const weeks: (Contribution | null)[][] = []
  for (let i = 0; i < cells.length; i += 7)
    weeks.push([...cells.slice(i, i + 7), ...Array(7)].slice(0, 7) as (Contribution | null)[])
  return weeks
}

function prettyDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString('en-US', {
    weekday: 'short', month: 'short', day: 'numeric', year: 'numeric',
  })
}

function calcTotal(data: Contribution[]) {
  // The API returns the whole calendar year, including future days — ignore those.
  const today = new Date().toISOString().slice(0, 10)
  return data.reduce((sum, c) => (c.date <= today ? sum + c.count : sum), 0)
}

// ─── Tooltip ─────────────────────────────────────────────────────────────────
// Rendered into <body> with fixed positioning so the graph's scroll container can't clip it.
function Tooltip({ state }: { state: TooltipState }) {
  if (!state.visible || !state.contribution || typeof document === 'undefined') return null
  const { count, date } = state.contribution
  return createPortal(
    <div
      className="pointer-events-none fixed z-[100]"
      style={{ left: state.x, top: state.y - 10, transform: 'translate(-50%, -100%)' }}
    >
      <div className="relative flex flex-col items-center">
        <div className="rounded-lg bg-neutral-950 dark:bg-white px-3 py-2 shadow-xl ring-1 ring-neutral-800 dark:ring-neutral-200">
          <p className="whitespace-nowrap text-[11px] font-semibold leading-none text-white dark:text-neutral-900 tracking-tight">
            <span className="font-bold">{count}</span>
            {' '}contribution{count !== 1 ? 's' : ''}
          </p>
          <p className="mt-1 whitespace-nowrap text-[10px] text-neutral-400 dark:text-neutral-500">
            {prettyDate(date)}
          </p>
        </div>
        <div className="h-0 w-0 border-x-[5px] border-t-[5px] border-x-transparent border-t-neutral-950 dark:border-t-white" />
      </div>
    </div>,
    document.body,
  )
}

// ─── GitHub Icon ─────────────────────────────────────────────────────────────
function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  )
}

// ─── Main Component ───────────────────────────────────────────────────────────
export function GithubContributions() {
  const [allContributions, setAllContributions] = useState<Contribution[]>(
    CONTRIBUTIONS_GITHUB.contributions as Contribution[]
  )
  const [loading, setLoading] = useState(false)
  const [usingFallback, setUsingFallback] = useState(false)

  const years = useMemo(
    () => [...new Set(allContributions.map(c => c.date.slice(0, 4)))].sort((a, b) => b.localeCompare(a)),
    [allContributions],
  )

  const [year, setYear] = useState<string>(years[0] ?? String(new Date().getFullYear()))
  const [tooltip, setTooltip] = useState<TooltipState>({ visible: false, x: 0, y: 0, contribution: null })

  // Fetch once — the API returns every year, so switching years is purely client-side.
  useEffect(() => {
    async function fetchContributions() {
      setLoading(true)
      setUsingFallback(false)

      try {
        const response = await fetch(
          `https://github-contributions-api.jogruber.de/v4/${GITHUB_USERNAME}`
        )

        if (!response.ok) throw new Error('API failed')

        const data = await response.json()

        if (data.contributions && Array.isArray(data.contributions) && data.contributions.length > 0) {
          setAllContributions(data.contributions)
        } else {
          throw new Error('No contributions data')
        }

      } catch (error) {
        console.error('Failed to fetch GitHub contributions:', error)
        setAllContributions(CONTRIBUTIONS_GITHUB.contributions as Contribution[])
        setUsingFallback(true)
      } finally {
        setLoading(false)
      }
    }

    fetchContributions()
  }, [])

  const filtered = useMemo(() => allContributions.filter(c => c.date.startsWith(year)), [allContributions, year])
  const weeks    = useMemo(() => buildWeeks(filtered), [filtered])
  const total    = useMemo(() => calcTotal(filtered), [filtered])

  const monthLabels = useMemo(() => {
    const labels: { text: string; col: number }[] = []
    let lastMonth = -1
    weeks.forEach((week, wi) => {
      const first = week.find(Boolean)
      if (first) {
        const m = new Date(first.date).getMonth()
        if (m !== lastMonth) { labels.push({ text: MONTH_LABELS[m], col: wi }); lastMonth = m }
      }
    })
    return labels
  }, [weeks])

  const onEnter = useCallback((e: React.MouseEvent<HTMLDivElement>, c: Contribution) => {
    const el = e.currentTarget.getBoundingClientRect()
    setTooltip({ visible: true, x: el.left + el.width / 2, y: el.top, contribution: c })
  }, [])
  const onLeave = useCallback(() => setTooltip(t => ({ ...t, visible: false })), [])

  // Viewport coordinates go stale when anything scrolls — hide instead of drifting.
  useEffect(() => {
    if (!tooltip.visible) return
    window.addEventListener('scroll', onLeave, { capture: true, passive: true })
    return () => window.removeEventListener('scroll', onLeave, { capture: true })
  }, [tooltip.visible, onLeave])


  return (
    <section className="relative w-full overflow-hidden px-3 py-5 sm:p-6 font-mono">
      {/* Same pixel field as the SloplessUI docs header; clears behind the graph */}
      <Pattern
        variant="pixels"
        glow
        className="text-neutral-950 dark:text-white [mask-image:radial-gradient(ellipse_42%_70%_at_50%_58%,transparent_30%,#000_100%)]"
      />
      <div className="relative z-10">

      {/* ── Header ── */}
      {/* Title left, controls right — on one row at every width; controls shrink on phones */}
      <div className="mb-5 flex items-center justify-between gap-3">
        <div className="min-w-0">
          <h2 className="truncate text-sm font-bold tracking-tight text-neutral-900 sm:text-base dark:text-neutral-100">
            Contribution Activity
          </h2>
          <p className="mt-0.5 truncate text-[11px] text-neutral-500 sm:text-xs">
            {total.toLocaleString()} contributions in {year}
            {usingFallback && (
              <span className="ml-2 text-neutral-400 dark:text-neutral-600">(cached)</span>
            )}
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              'group inline-flex h-7 items-center gap-1.5 rounded-md border px-2 text-[11px] font-semibold transition-colors sm:h-8 sm:rounded-lg sm:px-2.5 sm:text-xs',
              'border-neutral-200 bg-white text-neutral-700 hover:bg-neutral-100 hover:text-neutral-900',
              'dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300 dark:hover:bg-neutral-800 dark:hover:text-neutral-100',
            )}
          >
            <GitHubIcon className="size-3.5" />
            <span className="hidden min-[400px]:inline">@{GITHUB_USERNAME}</span>
            <span className="sr-only min-[400px]:hidden">GitHub profile</span>
          </a>

          <Select value={year} onValueChange={setYear} disabled={loading}>
            <SelectTrigger
              size="sm"
              aria-label="Select year"
              className={cn(
                'w-[74px] gap-1 rounded-md px-2 text-[11px] font-semibold data-[size=sm]:h-7',
                'sm:w-[92px] sm:rounded-lg sm:px-3 sm:text-xs sm:data-[size=sm]:h-8',
                'border-neutral-200 bg-white text-neutral-700',
                'dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-200',
              )}
            >
              <SelectValue placeholder="Year" />
            </SelectTrigger>
            <SelectContent>
              {years.map(y => (
                <SelectItem key={y} value={y} className="text-xs font-semibold">
                  {y}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* ── Graph — centered ── */}
      {/* Full-size cells; on phones the graph runs edge to edge and scrolls sideways */}
      <div className="-mx-3 flex justify-center sm:mx-0">
        <div className="relative w-fit max-w-full overflow-x-auto bg-neutral-50 px-3 py-3 scrollbar-hide sm:rounded-lg dark:bg-neutral-950">

          {loading && (
            <div className="absolute inset-0 z-10 flex items-center justify-center bg-neutral-50/80 dark:bg-neutral-950/80 backdrop-blur-sm rounded-lg">
              <div className="animate-spin rounded-full h-8 w-8 border-2 border-neutral-300 border-t-neutral-800 dark:border-neutral-700 dark:border-t-neutral-400" />
            </div>
          )}

          {/* Month labels */}
          <div className="flex" style={{ paddingLeft: DAY_OFFSET }}>
            {weeks.map((_, wi) => {
              const lbl = monthLabels.find(m => m.col === wi)
              return (
                <div
                  key={wi}
                  className="shrink-0 overflow-visible whitespace-nowrap text-[9px] font-semibold uppercase tracking-widest text-neutral-400 dark:text-neutral-500"
                  style={{ width: BLOCK + GAP }}
                >
                  {lbl ? lbl.text : ''}
                </div>
              )
            })}
          </div>

          <div className="flex items-start" style={{ gap: 0 }}>

            {/* Day-of-week labels */}
            <div className="flex shrink-0 flex-col" style={{ width: DAY_OFFSET, paddingTop: 2 }}>
              {['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map((d, i) => (
                <div
                  key={d}
                  className="text-[9px] font-medium text-neutral-300 dark:text-neutral-600"
                  style={{ height: BLOCK, marginBottom: GAP, lineHeight: `${BLOCK}px` }}
                >
                  {i % 2 === 1 ? d : ''}
                </div>
              ))}
            </div>

            {/* Grid */}
            <div className="flex" style={{ gap: GAP }}>
              {weeks.map((week, wi) => (
                <div key={wi} className="flex flex-col" style={{ gap: GAP }}>
                  {week.map((day, di) => (
                    <div
                      key={di}
                      style={{ width: BLOCK, height: BLOCK, borderRadius: 3 }}
                      className={cn(
                        'shrink-0 transition-all duration-100',
                        day
                          ? cn(LEVEL_COLORS[day.level], day.count > 0 && 'cursor-pointer hover:ring-1 hover:ring-neutral-900 hover:ring-offset-1 hover:ring-offset-neutral-50 dark:hover:ring-neutral-100 dark:hover:ring-offset-neutral-950')
                          : 'bg-transparent',
                      )}
                      onMouseEnter={day ? e => onEnter(e, day) : undefined}
                      onMouseLeave={day ? onLeave : undefined}
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>

          <Tooltip state={tooltip} />
        </div>
      </div>

      {/* ── Legend ── */}
      <div className="mt-4 flex items-center justify-center gap-1.5">
        <span className="text-[10px] text-neutral-500">Less</span>
        {[0, 1, 2, 3, 4].map(l => (
          <div key={l} style={{ width: 10, height: 10, borderRadius: 2 }} className={LEVEL_COLORS[l]} />
        ))}
        <span className="text-[10px] text-neutral-500">More</span>
      </div>
      </div>
    </section>
  )
}