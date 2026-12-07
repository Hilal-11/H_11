"use client"
import { useState } from 'react'
import Link from 'next/link'
import { AnimatePresence, motion } from 'motion/react'
import { LuPlus } from 'react-icons/lu'
import { HiOutlineArrowUpRight } from 'react-icons/hi2'
import { EXPERIENCE_LIST, type IExperience } from '@/config/experianceConfigData'
import { cn } from '@/lib/utils'
import { ProjectLogo } from '@/components/Landing/Projects/ProjectLogo'

function Experience() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <section id='experience' className='w-full h-auto overflow-hidden relative'>
      <div className='border w-full py-2 px-5 flex items-center justify-between gap-4'>
        <h1 className='text-3xl font-bold font-mono text-left'>Experience</h1>
        <span className='hidden sm:block font-mono text-xs text-neutral-400'>
          {EXPERIENCE_LIST.length} roles · newest first
        </span>
      </div>

      <ol className='border border-t-0 divide-y divide-neutral-200 dark:divide-neutral-800'>
        {EXPERIENCE_LIST.map((item, index) => (
          <ExperienceRow
            key={`${item.company}-${item.role}`}
            item={item}
            open={openIndex === index}
            onToggle={() => setOpenIndex((prev) => (prev === index ? null : index))}
          />
        ))}
      </ol>
    </section>
  )
}

export default Experience

function ExperienceRow({ item, open, onToggle }: { item: IExperience; open: boolean; onToggle: () => void }) {
  const panelId = `experience-${item.company.toLowerCase().replace(/\W+/g, '-')}`
  const isExternal = item.link?.startsWith('http')

  return (
    <li>
      <button
        type='button'
        onClick={onToggle}
        aria-expanded={open}
        aria-controls={panelId}
        className={cn(
          'group flex w-full items-center gap-4 px-5 py-4 text-left transition-colors',
          'hover:bg-neutral-100 dark:hover:bg-neutral-900/60',
          open && 'bg-neutral-100/70 dark:bg-neutral-900/40',
        )}
      >
        {item.logo ? (
          <ProjectLogo name={item.company} logo={item.logo} className='size-9' />
        ) : (
          <span className='flex size-9 shrink-0 items-center justify-center rounded-md border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 font-mono text-sm font-bold text-neutral-700 dark:text-neutral-300'>
            {item.company.charAt(0)}
          </span>
        )}

        <span className='min-w-0 flex-1'>
          <span className='block truncate font-sans text-[15px] font-semibold text-neutral-900 dark:text-neutral-100'>
            {item.role}
          </span>
          <span className='block truncate font-mono text-xs text-neutral-500'>
            {item.company} · {item.employmentType}
          </span>
        </span>

        <span className='hidden sm:flex shrink-0 items-center gap-2 font-mono text-xs text-neutral-500'>
          {item.current && (
            <span aria-label='Current role' className='size-1.5 rounded-full bg-neutral-800 dark:bg-neutral-200' />
          )}
          {item.period}
        </span>

        <motion.span
          animate={{ rotate: open ? 45 : 0 }}
          transition={{ duration: 0.2 }}
          className='inline-flex shrink-0 text-neutral-400 group-hover:text-neutral-900 dark:group-hover:text-neutral-100'
        >
          <LuPlus className='size-4' />
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={panelId}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
            className='overflow-hidden'
          >
            <div className='flex flex-col gap-4 px-5 pb-5 pt-1 sm:pl-[4.25rem]'>
              {/* period is hidden in the row on mobile, so repeat it here */}
              <p className='sm:hidden font-mono text-xs text-neutral-500'>{item.period} · {item.location}</p>

              <p className='max-w-3xl font-mono text-[12px] leading-relaxed text-neutral-500 dark:text-neutral-400'>
                {item.description}
              </p>

              <ul className='flex flex-col gap-1.5'>
                {item.highlights.map((h) => (
                  <li key={h} className='flex gap-2.5 font-sans text-[13px] lg:text-sm leading-relaxed text-neutral-600 dark:text-neutral-400'>
                    <span aria-hidden className='mt-[9px] size-1 shrink-0 rounded-full bg-neutral-400 dark:bg-neutral-600' />
                    {h}
                  </li>
                ))}
              </ul>

              <div className='flex flex-wrap items-center gap-1.5'>
                {item.skills.map((skill) => (
                  <span
                    key={skill}
                    className='rounded-sm border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900 px-2 py-[3px] font-mono text-[10px] lg:text-[11px] text-neutral-600 dark:text-neutral-400 whitespace-nowrap'
                  >
                    {skill}
                  </span>
                ))}
                {item.link && (
                  <Link
                    href={item.link}
                    target={isExternal ? '_blank' : undefined}
                    rel={isExternal ? 'noopener noreferrer' : undefined}
                    className='ml-1 inline-flex items-center gap-1 font-mono text-[11px] text-neutral-500 underline-offset-4 hover:text-neutral-900 hover:underline dark:hover:text-neutral-100'
                  >
                    Visit {item.company}
                    <HiOutlineArrowUpRight className='size-3' />
                  </Link>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  )
}
