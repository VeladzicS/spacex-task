import type { Launch } from '@/types'

interface LaunchStatsProps {
  launch: Launch
}

interface StatItemProps {
  label: string
  value: React.ReactNode
}

function StatItem({ label, value }: StatItemProps) {
  return (
    <div className="rounded-lg border border-white/8 bg-white/4 px-4 py-3">
      <dt className="text-[10px] font-semibold uppercase tracking-wider text-zinc-500">
        {label}
      </dt>
      <dd className="mt-1 text-sm font-semibold text-white">{value}</dd>
    </div>
  )
}

export function LaunchStats({ launch }: LaunchStatsProps) {
  const coreCount = launch.cores.filter((c) => c.core).length
  const crewCount = launch.crew.length
  const reused = launch.cores.some((c) => c.reused)

  return (
    <div>
      <h2 className="mb-3 text-xs font-semibold uppercase tracking-wider text-zinc-500">
        Mission stats
      </h2>
      <dl className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        <StatItem label="Flight no." value={`#${launch.flight_number}`} />
        <StatItem label="Cores" value={coreCount || '—'} />
        <StatItem label="Crew" value={crewCount || 'Uncrewed'} />
        <StatItem label="Booster" value={reused ? 'Reused' : 'New'} />
      </dl>
    </div>
  )
}
