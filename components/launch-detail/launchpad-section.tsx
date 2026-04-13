import { MapPin } from 'lucide-react'
import type { Launchpad } from '@/types'
import { Badge } from '@/components/ui/badge'

interface LaunchpadSectionProps {
  launchpad: Launchpad
}

const statusVariant: Record<string, 'success' | 'failure' | 'upcoming' | 'unknown'> = {
  active: 'success',
  inactive: 'unknown',
  retired: 'unknown',
  lost: 'failure',
  'under construction': 'upcoming',
}

export function LaunchpadSection({ launchpad }: LaunchpadSectionProps) {
  return (
    <section aria-labelledby="launchpad-heading">
      <h2
        id="launchpad-heading"
        className="mb-3 text-xs font-semibold uppercase tracking-wider text-zinc-500"
      >
        Launchpad
      </h2>
      <div className="rounded-xl border border-white/8 bg-white/4 p-5">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-emerald-600/15">
            <MapPin size={20} className="text-emerald-400" aria-hidden="true" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-sm font-semibold text-white">{launchpad.name}</h3>
              <Badge variant={statusVariant[launchpad.status] ?? 'unknown'}>
                {launchpad.status}
              </Badge>
            </div>
            <p className="mt-0.5 text-xs text-zinc-500">
              {launchpad.locality}, {launchpad.region}
            </p>
          </div>
        </div>

        {launchpad.details && (
          <p className="mt-4 text-sm leading-relaxed text-zinc-400">
            {launchpad.details}
          </p>
        )}

        <dl className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
          {[
            { label: 'Full name', value: launchpad.full_name },
            {
              label: 'Coordinates',
              value: `${launchpad.latitude.toFixed(3)}°, ${launchpad.longitude.toFixed(3)}°`,
            },
            {
              label: 'Launch record',
              value: `${launchpad.launch_successes} / ${launchpad.launch_attempts}`,
            },
          ].map(({ label, value }) => (
            <div key={label}>
              <dt className="text-[10px] font-semibold uppercase tracking-wider text-zinc-500">
                {label}
              </dt>
              <dd className="mt-0.5 text-sm text-zinc-300">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
