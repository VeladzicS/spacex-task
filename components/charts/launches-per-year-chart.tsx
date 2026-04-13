'use client'

import {
  BarChart,
  Bar,
  XAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts'
import type { YearStat } from '@/lib/queries/stats.queries'
import { Skeleton } from '@/components/ui/skeleton'

interface LaunchesPerYearChartProps {
  data: YearStat[]
  isLoading: boolean
}

const COLORS = {
  success: '#10b981',
  failure: '#ef4444',
  upcoming: '#3b82f6',
}

function CustomTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean
  payload?: { name: string; value: number; color: string }[]
  label?: string
}) {
  if (!active || !payload?.length) return null

  return (
    <div className="rounded-lg border border-white/10 bg-zinc-900 px-3 py-2 text-xs shadow-xl">
      <p className="mb-1.5 font-semibold text-white">{label}</p>
      {payload.map((p) => (
        <p key={p.name} style={{ color: p.color }}>
          {p.name.charAt(0).toUpperCase() + p.name.slice(1)}: {p.value}
        </p>
      ))}
    </div>
  )
}

export function LaunchesPerYearChart({
  data,
  isLoading,
}: LaunchesPerYearChartProps) {
  if (isLoading) {
    return (
      <div className="space-y-2">
        <Skeleton className="h-5 w-40" />
        <Skeleton className="h-48 w-full" />
      </div>
    )
  }

  return (
    <div>
      <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-zinc-500">
        Launches per year
      </h3>
      <ResponsiveContainer width="100%" height={200}>
        <BarChart data={data} margin={{ top: 4, right: 0, left: 0, bottom: 0 }}>
          <XAxis
            dataKey="year"
            tick={{ fill: '#71717a', fontSize: 10 }}
            axisLine={false}
            tickLine={false}
            interval="preserveStartEnd"
          />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255,255,255,0.04)' }} />
          <Bar dataKey="success" name="success" stackId="a" radius={[0, 0, 0, 0]}>
            {data.map((entry) => (
              <Cell key={entry.year} fill={COLORS.success} />
            ))}
          </Bar>
          <Bar dataKey="failure" name="failure" stackId="a">
            {data.map((entry) => (
              <Cell key={entry.year} fill={COLORS.failure} />
            ))}
          </Bar>
          <Bar dataKey="upcoming" name="upcoming" stackId="a" radius={[3, 3, 0, 0]}>
            {data.map((entry) => (
              <Cell key={entry.year} fill={COLORS.upcoming} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>

      {/* Legend */}
      <div className="mt-1 flex items-center gap-4">
        {(
          [
            { key: 'success', label: 'Success', color: COLORS.success },
            { key: 'failure', label: 'Failed', color: COLORS.failure },
            { key: 'upcoming', label: 'Upcoming', color: COLORS.upcoming },
          ] as const
        ).map(({ key, label, color }) => (
          <span key={key} className="flex items-center gap-1 text-[10px] text-zinc-500">
            <span
              className="inline-block h-2 w-2 rounded-sm"
              style={{ backgroundColor: color }}
            />
            {label}
          </span>
        ))}
      </div>
    </div>
  )
}
