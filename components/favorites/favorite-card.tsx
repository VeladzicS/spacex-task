import Image from 'next/image'
import Link from 'next/link'
import { Calendar, Hash, Rocket, Trash2 } from 'lucide-react'
import type { Launch } from '@/types'
import { LaunchStatusBadge } from '@/components/ui/badge'
import { formatLaunchDateSummary } from '@/utils/date'

interface FavoriteCardProps {
  launch: Launch
  onRemoveRequest: (launch: Launch) => void
}

export function FavoriteCard({ launch, onRemoveRequest }: FavoriteCardProps) {
  return (
    <article className="group relative flex gap-4 rounded-xl border border-white/8 bg-white/4 p-4 transition-colors hover:border-white/16">
      {/* Mission patch */}
      <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg bg-white/8">
        {launch.links.patch.small ? (
          <Image
            src={launch.links.patch.small}
            alt={`${launch.name} mission patch`}
            fill
            className="object-contain p-1"
            sizes="48px"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center">
            <Rocket size={20} className="text-zinc-600" aria-hidden="true" />
          </div>
        )}
      </div>

      {/* Info */}
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <Link
            href={`/launches/${launch.id}`}
            className="text-sm font-semibold text-white hover:text-blue-300 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
          >
            {launch.name}
          </Link>
          <LaunchStatusBadge upcoming={launch.upcoming} success={launch.success} />
        </div>

        <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-zinc-500">
          <span className="flex items-center gap-1">
            <Calendar size={11} aria-hidden="true" />
            {formatLaunchDateSummary(launch.date_utc, launch.date_precision)}
          </span>
          <span className="flex items-center gap-1">
            <Hash size={11} aria-hidden="true" />
            Flight {launch.flight_number}
          </span>
        </div>
      </div>

      {/* Remove */}
      <button
        type="button"
        onClick={() => onRemoveRequest(launch)}
        aria-label={`Remove ${launch.name} from favorites`}
        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-zinc-600 transition-colors hover:bg-red-500/10 hover:text-red-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-500"
      >
        <Trash2 size={15} aria-hidden="true" />
      </button>
    </article>
  )
}
