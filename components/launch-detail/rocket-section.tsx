import { Rocket as RocketIcon, ExternalLink } from 'lucide-react'
import type { Rocket } from '@/types'
import { Badge } from '@/components/ui/badge'
import { formatHumanDate } from '@/utils/date'

interface RocketSectionProps {
  rocket: Rocket
}

export function RocketSection({ rocket }: RocketSectionProps) {
  return (
    <section aria-labelledby="rocket-heading">
      <h2
        id="rocket-heading"
        className="mb-3 text-xs font-semibold uppercase tracking-wider text-zinc-500"
      >
        Rocket
      </h2>
      <div className="rounded-xl border border-white/8 bg-white/4 p-5">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-600/15">
            <RocketIcon size={20} className="text-blue-400" aria-hidden="true" />
          </div>
          <div className="flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-sm font-semibold text-white">{rocket.name}</h3>
              <Badge variant={rocket.active ? 'success' : 'unknown'}>
                {rocket.active ? 'Active' : 'Retired'}
              </Badge>
            </div>
            <p className="mt-0.5 text-xs text-zinc-500 capitalize">
              {rocket.type} · {rocket.country}
            </p>
          </div>
          {rocket.wikipedia && (
            <a
              href={rocket.wikipedia}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${rocket.name} Wikipedia page (opens in new tab)`}
              className="text-zinc-500 transition-colors hover:text-zinc-400"
            >
              <ExternalLink size={14} aria-hidden="true" />
            </a>
          )}
        </div>

        {rocket.description && (
          <p className="mt-4 text-sm leading-relaxed text-zinc-400">
            {rocket.description}
          </p>
        )}

        <dl className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
          {[
            { label: 'Height', value: rocket.height.meters ? `${rocket.height.meters} m` : '—' },
            { label: 'Diameter', value: rocket.diameter.meters ? `${rocket.diameter.meters} m` : '—' },
            { label: 'Mass', value: rocket.mass.kg ? `${(rocket.mass.kg / 1000).toFixed(0)} t` : '—' },
            { label: 'Engines', value: `${rocket.engines.number}× ${rocket.engines.type}` },
            { label: 'Success rate', value: `${rocket.success_rate_pct}%` },
            { label: 'First flight', value: formatHumanDate(rocket.first_flight) },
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
