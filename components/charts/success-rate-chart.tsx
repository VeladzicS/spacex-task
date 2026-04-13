'use client'

import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts'
import type { OverallStats } from '@/lib/queries/stats.queries'
import { Skeleton } from '@/components/ui/skeleton'

interface SuccessRateChartProps {
  overall: OverallStats | undefined
  isLoading: boolean
}

const SLICE_COLORS = {
  Success: '#10b981',
  Failed: '#ef4444',
  Upcoming: '#3b82f6',
}

function CustomTooltip({
  active,
  payload,
}: {
  active?: boolean
  payload?: { name: string; value: number }[]
}) {
  if (!active || !payload?.length) return null
  return (
    <div className="rounded-lg border border-white/10 bg-zinc-900 px-3 py-2 text-xs shadow-xl">
      <p className="text-white">
        {payload[0].name}: <span className="font-semibold">{payload[0].value}</span>
      </p>
    </div>
  )
}

export function SuccessRateChart({ overall, isLoading }: SuccessRateChartProps) {
  if (isLoading || !overall) {
    return (
      <div className="space-y-2">
        <Skeleton className="h-5 w-32" />
        <Skeleton className="h-48 w-full" />
      </div>
    )
  }

  const slices = [
    { name: 'Success', value: overall.success },
    { name: 'Failed', value: overall.failure },
    { name: 'Upcoming', value: overall.upcoming },
  ].filter((s) => s.value > 0)

  return (
    <div>
      <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-zinc-500">
        Overall results
      </h3>
      <div className="flex items-center gap-4">
        <ResponsiveContainer width={160} height={160}>
          <PieChart>
            <Pie
              data={slices}
              cx="50%"
              cy="50%"
              innerRadius={48}
              outerRadius={72}
              paddingAngle={2}
              dataKey="value"
              strokeWidth={0}
            >
              {slices.map((s) => (
                <Cell
                  key={s.name}
                  fill={SLICE_COLORS[s.name as keyof typeof SLICE_COLORS]}
                />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
          </PieChart>
        </ResponsiveContainer>

        <div className="flex flex-col gap-3">
          {/* Big number */}
          <div>
            <p className="text-3xl font-bold text-white">{overall.successRate}%</p>
            <p className="text-[10px] text-zinc-500 uppercase tracking-wider">
              Success rate
            </p>
          </div>

          {/* Stats */}
          <div className="space-y-1.5">
            {slices.map((s) => (
              <div key={s.name} className="flex items-center gap-2 text-xs">
                <span
                  className="h-2 w-2 shrink-0 rounded-full"
                  style={{ backgroundColor: SLICE_COLORS[s.name as keyof typeof SLICE_COLORS] }}
                />
                <span className="text-zinc-400">{s.name}</span>
                <span className="ml-auto font-semibold text-white">{s.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
