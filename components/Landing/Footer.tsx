"use client"
import { useEffect, useState, useSyncExternalStore } from 'react'
import Link from 'next/link'
import { useTheme } from 'next-themes'
import { Monitor, Moon, Sun, ArrowUp, ArrowUpRight, Mail, Download } from 'lucide-react'
import {
  FOOTER_COLUMNS,
  FOOTER_TAGLINE,
  FOOTER_EMAIL,
  FOOTER_RESUME,
  FOOTER_LOCATION,
  FOOTER_TIMEZONE,
  DESIGN_INSPIRATION,
  type FooterLink,
} from '@/config/footerConfigData'
import { SOCIAL_LINKS } from '@/config/GeneralConfigH_11'
import { cn } from '@/lib/utils'
import { ProjectLogo } from '@/components/Landing/Projects/ProjectLogo'

const isExternal = (href: string) => href.startsWith('http')

function Footer() {
  return (
    <footer className='relative w-full px-2 bg-neutral-50 dark:bg-neutral-950'>
      <div className='relative max-w-7xl w-full mx-auto border-l border-r border-t border-neutral-300 dark:border-neutral-800'>

        {/* ── Top: brand + link columns ── */}
        <div className='grid grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr_1fr] gap-y-2 py-4 lg:py-6 border-b border-neutral-200 dark:border-neutral-800'>

          {/* Brand */}
          <div className='col-span-2 lg:col-span-1 flex flex-col gap-5 p-6 lg:p-8'>
            <Link href='/' className='w-fit font-sans text-xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100'>
              HILAL-11
            </Link>
            <p className='max-w-sm font-mono text-xs leading-relaxed text-neutral-500 dark:text-neutral-400'>
              {FOOTER_TAGLINE}
            </p>

            <Link
              href='/contact'
              className='group inline-flex w-fit items-center gap-2 rounded-full border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900 px-3 py-1 font-mono text-[11px] text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors'
            >
              <span className='relative flex size-1.5'>
                <span className='absolute inline-flex size-full animate-ping rounded-full bg-neutral-500 opacity-60' />
                <span className='relative inline-flex size-1.5 rounded-full bg-neutral-800 dark:bg-neutral-200' />
              </span>
              Available for client work
              <ArrowUpRight className='size-3 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5' />
            </Link>

            <div className='flex flex-col gap-2'>
              <a
                href={`mailto:${FOOTER_EMAIL}`}
                className='inline-flex w-fit items-center gap-2 font-sans text-sm text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors break-all'
              >
                <Mail className='size-3.5 shrink-0' />
                {FOOTER_EMAIL}
              </a>
              <a
                href={FOOTER_RESUME}
                download
                className='inline-flex w-fit items-center gap-2 font-sans text-sm text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors'
              >
                <Download className='size-3.5 shrink-0' />
                Download resume
              </a>
            </div>
          </div>

          {/* Link columns */}
          {FOOTER_COLUMNS.map((column) => (
            <nav
              key={column.id}
              aria-label={column.title}
              className='p-6 lg:p-8'
            >
              <FooterHeading>{column.title}</FooterHeading>
              <ul className='mt-4 flex flex-col gap-2.5'>
                {column.links.map((link) => (
                  <li key={link.label}>
                    <FooterAnchor link={link} withLogo={column.id === 'products'} />
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          {/* Social */}
          <nav aria-label='Social' className='p-6 lg:p-8'>
            <FooterHeading>Connect</FooterHeading>
            <ul className='mt-4 flex flex-col gap-2.5'>
              {SOCIAL_LINKS.map(({ id, Icon, social_link, social_name }) => (
                <li key={id}>
                  <a
                    href={social_link}
                    target='_blank'
                    rel='noopener noreferrer'
                    className='group inline-flex items-center gap-2 font-sans text-sm text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors'
                  >
                    <Icon className='size-3.5' />
                    {social_name}
                    <ArrowUpRight className='size-3 opacity-0 -translate-x-1 transition-all group-hover:opacity-60 group-hover:translate-x-0' />
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* ── Credits ── */}
        <div className='flex flex-wrap items-center gap-x-3 gap-y-1 px-6 lg:px-8 py-3 border-b border-neutral-200 dark:border-neutral-800 font-mono text-[11px] text-neutral-400 dark:text-neutral-500'>
          <span>Design inspired by</span>
          {DESIGN_INSPIRATION.map((link, i) => (
            <span key={link.label} className='inline-flex items-center gap-3'>
              <a
                href={link.href}
                target='_blank'
                rel='noopener noreferrer'
                className='hover:text-neutral-900 dark:hover:text-neutral-100 underline-offset-4 hover:underline transition-colors'
              >
                {link.label}
              </a>
              {i < DESIGN_INSPIRATION.length - 1 && <span aria-hidden>/</span>}
            </span>
          ))}
        </div>

        {/* ── Bottom bar ── */}
        <div className='flex flex-col-reverse gap-4 md:flex-row md:items-center md:justify-between px-6 lg:px-8 py-4 font-mono text-[11px] text-neutral-500 dark:text-neutral-400'>
          <div className='flex flex-wrap items-center gap-x-3 gap-y-1'>
            <span>© {new Date().getFullYear()} Hilal_11. All rights reserved.</span>
            <span aria-hidden className='hidden sm:inline text-neutral-300 dark:text-neutral-700'>|</span>
            <span>Built with Next.js, Tailwind CSS &amp; Motion</span>
          </div>

          <div className='flex flex-wrap items-center gap-3'>
            <LocalTime />
            <ThemeSwitcher />
            <a
              href='#top'
              aria-label='Back to top'
              className='inline-flex size-7 items-center justify-center rounded-md border border-neutral-200 dark:border-neutral-800 text-neutral-500 hover:text-neutral-900 dark:hover:text-neutral-100 hover:bg-neutral-100 dark:hover:bg-neutral-900 transition-colors'
            >
              <ArrowUp className='size-3.5' />
            </a>
          </div>
        </div>

        {/* ── Wordmark ── */}
        <div
          aria-hidden
          className='select-none overflow-hidden border-t border-neutral-200 dark:border-neutral-800 flex justify-center mask-l-from-60% mask-r-from-60%'
        >
          <span className='font-mono font-bold leading-[0.8] whitespace-nowrap text-[22vw] lg:text-[13rem] translate-y-[12%] bg-gradient-to-b from-neutral-300 to-transparent dark:from-neutral-700 bg-clip-text text-transparent'>
            HILAL_11
          </span>
        </div>
      </div>
    </footer>
  )
}

export default Footer

function FooterHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className='font-mono text-[11px] font-semibold uppercase tracking-widest text-neutral-900 dark:text-neutral-100'>
      {children}
    </h2>
  )
}

function FooterAnchor({ link, withLogo = false }: { link: FooterLink; withLogo?: boolean }) {
  const external = isExternal(link.href)
  const baseClass = cn('inline-flex items-center font-sans text-sm text-neutral-500 dark:text-neutral-400', withLogo ? 'gap-2' : 'gap-1.5')
  const className = `group ${baseClass} hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors`
  const content = (
    <>
      {withLogo && <ProjectLogo name={link.label} logo={link.logo} className='size-5 rounded-[5px]' />}
      {link.label}
      {link.badge && (
        <span className='rounded-sm border border-neutral-200 dark:border-neutral-800 px-1 py-px font-mono text-[9px] uppercase tracking-wider text-neutral-500'>
          {link.badge}
        </span>
      )}
      {external && (
        <ArrowUpRight className='size-3 opacity-40 transition-all group-hover:opacity-80 group-hover:-translate-y-0.5 group-hover:translate-x-0.5' />
      )}
    </>
  )

  if (!link.href) {
    return <span className={baseClass}>{content}</span>
  }
  if (external) {
    return (
      <a href={link.href} target='_blank' rel='noopener noreferrer' className={className}>
        {content}
      </a>
    )
  }
  if (link.href.endsWith('.pdf')) {
    return <a href={link.href} download className={className}>{content}</a>
  }
  return <Link href={link.href} className={className}>{content}</Link>
}

const noopSubscribe = () => () => {}
const useMounted = () => useSyncExternalStore(noopSubscribe, () => true, () => false)

/** Live local time — rendered only on the client so it never causes a hydration mismatch. */
function LocalTime() {
  const mounted = useMounted()
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 30_000)
    return () => clearInterval(id)
  }, [])

  const time = mounted
    ? now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: FOOTER_TIMEZONE })
    : '--:--'

  return (
    <span className='inline-flex items-center gap-1.5'>
      {FOOTER_LOCATION}
      <span className='text-neutral-300 dark:text-neutral-700'>·</span>
      <time className='tabular-nums text-neutral-700 dark:text-neutral-300'>{time}</time>
      IST
    </span>
  )
}

const THEMES = [
  { value: 'light', label: 'Light theme', Icon: Sun },
  { value: 'system', label: 'System theme', Icon: Monitor },
  { value: 'dark', label: 'Dark theme', Icon: Moon },
] as const

function ThemeSwitcher() {
  const { theme, setTheme } = useTheme()
  const mounted = useMounted()

  return (
    <div role='radiogroup' aria-label='Theme' className='inline-flex items-center gap-0.5 rounded-md border border-neutral-200 dark:border-neutral-800 p-0.5'>
      {THEMES.map(({ value, label, Icon }) => {
        const active = mounted && theme === value
        return (
          <button
            key={value}
            type='button'
            role='radio'
            aria-checked={active}
            aria-label={label}
            title={label}
            onClick={() => setTheme(value)}
            className={cn(
              'inline-flex size-6 items-center justify-center rounded-[5px] transition-colors',
              active
                ? 'bg-neutral-900 text-neutral-50 dark:bg-neutral-100 dark:text-neutral-900'
                : 'text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100',
            )}
          >
            <Icon className='size-3.5' />
          </button>
        )
      })}
    </div>
  )
}
