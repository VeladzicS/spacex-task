'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Calendar, Hash, Rocket, ArrowLeftRight } from 'lucide-react'
import { m } from 'framer-motion'
import type { Launch } from '@/types'
import { LaunchStatusBadge } from '@/components/ui/badge'
import { FavoriteButton } from '@/components/ui/favorite-button'
import { formatLaunchDateSummary } from '@/utils/date'
import { useSingleFavorite } from '@/facades/use-favorites-facade'
import { cn } from '@/utils/cn'

interface LaunchCardProps {
  launch: Launch
  index?: number
  isCompareSelected?: boolean
  canAddToCompare?: boolean
  onCompareToggle?: (launch: Launch) => void
}

export function LaunchCard({
  launch,
  index = 0,
  isCompareSelected = false,
  canAddToCompare = true,
  onCompareToggle,
}: LaunchCardProps) {
  const { isFavorite, toggle } = useSingleFavorite(launch)

  return (
    <m.article
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, delay: Math.min(index * 0.03, 0.3) }}
    >
      <Link
        href={`/launches/${launch.id}`}
        className={cn(
          'group relative flex flex-col rounded-xl border p-5 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500',
          isCompareSelected
            ? 'border-blue-500/60 bg-blue-600/8 hover:border-blue-500/80'
            : 'border-white/8 bg-white/4 hover:border-blue-500/40 hover:bg-white/6',
        )}
        aria-label={`${launch.name} — view details`}
      >
        {/* Compare highlight ring */}
        {isCompareSelected && (
          <span className="absolute right-2 top-2 flex h-5 w-5 items-center justify-center rounded-full bg-blue-600 text-[9px] font-bold text-white">
            ✓
          </span>
        )}

        {/* Top row */}
        <div className="flex items-start gap-4">
          <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg bg-white/8">
            {launch.links.patch.small ? (
              <Image
                src={launch.links.patch.small}
                alt={`${launch.name} mission patch`}
                fill
                className="object-contain p-1"
                sizes="56px"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center">
                <Rocket size={22} className="text-zinc-600" aria-hidden="true" />
              </div>
            )}
          </div>

          <div className="min-w-0 flex-1">
            <h2 className="truncate text-sm font-semibold text-white transition-colors group-hover:text-blue-300">
              {launch.name}
            </h2>
            <p className="mt-0.5 flex items-center gap-1 text-xs text-zinc-500">
              <Calendar size={11} aria-hidden="true" />
              {formatLaunchDateSummary(launch.date_utc, launch.date_precision)}
            </p>
          </div>

          <LaunchStatusBadge upcoming={launch.upcoming} success={launch.success} />
        </div>

        {launch.details && (
          <p className="mt-3 line-clamp-2 text-xs leading-relaxed text-zinc-400">
            {launch.details}
          </p>
        )}

        {/* Footer */}
        <div className="mt-4 flex items-center justify-between">
          <div className="flex items-center gap-1.5 text-xs text-zinc-500">
            <Hash size={11} aria-hidden="true" />
            <span>Flight {launch.flight_number}</span>
          </div>

          <div className="flex items-center gap-1">
            {/* Compare toggle */}
            {onCompareToggle && (canAddToCompare || isCompareSelected) && (
              <button
                type="button"
                onClick={(e) => {
                  e.preventDefault()
                  e.stopPropagation()
                  onCompareToggle(launch)
                }}
                aria-label={
                  isCompareSelected
                    ? `Remove ${launch.name} from compare`
                    : `Add ${launch.name} to compare`
                }
                aria-pressed={isCompareSelected}
                className={cn(
                  'flex h-8 w-8 items-center justify-center rounded-full transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500',
                  isCompareSelected
                    ? 'bg-blue-600/30 text-blue-400 hover:bg-blue-600/40'
                    : 'bg-white/10 text-zinc-400 hover:bg-white/20 hover:text-white',
                )}
              >
                <ArrowLeftRight size={13} aria-hidden="true" />
              </button>
            )}

            <FavoriteButton isFavorite={isFavorite} onToggle={toggle} />
          </div>
        </div>
      </Link>
    </m.article>
  )
}
