'use client'

import { useState } from 'react'
import { BarChart2, ChevronDown, ChevronUp } from 'lucide-react'
import { m, AnimatePresence } from 'framer-motion'
import { useQuery } from '@tanstack/react-query'
import { statsQuery } from '@/lib/queries/stats.queries'
import { LaunchesPerYearChart } from './launches-per-year-chart'
import { SuccessRateChart } from './success-rate-chart'

export function StatsPanel() {
  const [open, setOpen] = useState(false)
  const { data, isLoading } = useQuery(statsQuery())
  const byYear = data?.byYear ?? []
  const overall = data?.overall

  return (
    <div className="rounded-xl border border-white/8 bg-white/4">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls="stats-panel-content"
        className="flex w-full items-center justify-between px-4 py-3 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 rounded-xl"
      >
        <span className="flex items-center gap-2 text-sm font-medium text-zinc-300">
          <BarChart2 size={15} className="text-blue-400" aria-hidden="true" />
          Launch statistics
          {overall && !isLoading && (
            <span className="text-xs text-zinc-500 hidden sm:block">
              · {overall.total} total · {overall.successRate}% success
            </span>
          )}
        </span>
        {open ? (
          <ChevronUp size={15} className="text-zinc-500" aria-hidden="true" />
        ) : (
          <ChevronDown size={15} className="text-zinc-500" aria-hidden="true" />
        )}
      </button>

      <AnimatePresence>
        {open && (
          <m.div
            id="stats-panel-content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <div className="grid gap-6 border-t border-white/8 px-4 py-4 sm:grid-cols-2">
              <LaunchesPerYearChart data={byYear} isLoading={isLoading} />
              <SuccessRateChart overall={overall} isLoading={isLoading} />
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </div>
  )
}
