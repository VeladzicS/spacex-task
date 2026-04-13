import Image from 'next/image'
import Link from 'next/link'
import { Rocket, MapPin, Calendar, Hash, ExternalLink } from 'lucide-react'
import type { Launch, Rocket as RocketType, Launchpad } from '@/types'
import { LaunchStatusBadge } from '@/components/ui/badge'
import { formatLaunchDateSummary } from '@/utils/date'

interface CompareColumnProps {
  launch: Launch
  rocket: RocketType | null
  launchpad: Launchpad | null
}

interface RowProps {
  label: string
  value: React.ReactNode
}

function Row({ label, value }: RowProps) {
  return (
    <div className="flex flex-col gap-0.5 border-b border-white/6 py-3 last:border-0">
      <dt className="text-[10px] font-semibold uppercase tracking-wider text-zinc-500">
        {label}
      </dt>
      <dd className="text-sm text-zinc-200">{value}</dd>
    </div>
  )
}

export function CompareColumn({ launch, rocket, launchpad }: CompareColumnProps) {
  return (
    <div className="flex flex-col rounded-xl border border-white/8 bg-white/4">
      {/* Header */}
      <div className="flex flex-col items-center gap-3 border-b border-white/8 p-5 text-center">
        <div className="relative h-20 w-20 overflow-hidden rounded-xl bg-white/8">
          {launch.links.patch.large ? (
            <Image
              src={launch.links.patch.large}
              alt={`${launch.name} mission patch`}
              fill
              className="object-contain p-1.5"
              sizes="80px"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center">
              <Rocket size={28} className="text-zinc-600" aria-hidden="true" />
            </div>
          )}
        </div>

        <div>
          <Link
            href={`/launches/${launch.id}`}
            className="text-base font-bold text-white hover:text-blue-300 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-500"
          >
            {launch.name}
            <ExternalLink size={12} className="ml-1.5 inline text-zinc-500" aria-hidden="true" />
          </Link>
          <div className="mt-1.5 flex items-center justify-center gap-2">
            <LaunchStatusBadge upcoming={launch.upcoming} success={launch.success} />
          </div>
        </div>
      </div>

      {/* Data rows */}
      <dl className="px-5">
        <Row
          label="Launch date"
          value={
            <span className="flex items-center gap-1.5">
              <Calendar size={12} className="text-zinc-500" aria-hidden="true" />
              {formatLaunchDateSummary(launch.date_utc, launch.date_precision)}
            </span>
          }
        />
        <Row
          label="Flight number"
          value={
            <span className="flex items-center gap-1.5">
              <Hash size={12} className="text-zinc-500" aria-hidden="true" />
              {launch.flight_number}
            </span>
          }
        />
        <Row
          label="Result"
          value={
            launch.upcoming
              ? 'Upcoming'
              : launch.success === true
                ? 'Success'
                : launch.success === false
                  ? 'Failed'
                  : 'Unknown'
          }
        />
        <Row label="Crew" value={launch.crew.length > 0 ? `${launch.crew.length} crew` : 'Uncrewed'} />
        <Row
          label="Cores"
          value={launch.cores.filter((c) => c.core).length || '—'}
        />
        <Row
          label="Booster reuse"
          value={launch.cores.some((c) => c.reused) ? 'Yes' : 'No / N/A'}
        />

        {/* Rocket */}
        <Row
          label="Rocket"
          value={
            rocket ? (
              <span className="flex items-center gap-1.5">
                <Rocket size={12} className="text-zinc-500" aria-hidden="true" />
                {rocket.name}
              </span>
            ) : (
              '—'
            )
          }
        />
        {rocket && (
          <Row
            label="Success rate"
            value={`${rocket.success_rate_pct}%`}
          />
        )}

        {/* Launchpad */}
        <Row
          label="Launchpad"
          value={
            launchpad ? (
              <span className="flex items-center gap-1.5">
                <MapPin size={12} className="text-zinc-500" aria-hidden="true" />
                {launchpad.name}
              </span>
            ) : (
              '—'
            )
          }
        />
        {launchpad && (
          <Row label="Location" value={`${launchpad.locality}, ${launchpad.region}`} />
        )}

        {/* Webcast */}
        {launch.links.webcast && (
          <div className="py-4">
            <a
              href={launch.links.webcast}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-white/8 px-3 py-2 text-xs font-medium text-zinc-300 hover:bg-white/12 hover:text-white transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-500"
            >
              <ExternalLink size={12} aria-hidden="true" />
              Watch webcast
              <span className="sr-only"> (opens in new tab)</span>
            </a>
          </div>
        )}
      </dl>
    </div>
  )
}
