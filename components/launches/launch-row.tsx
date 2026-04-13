'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Rocket, ArrowLeftRight } from 'lucide-react'
import type { Launch } from '@/types'
import { LaunchStatusBadge } from '@/components/ui/badge'
import { FavoriteButton } from '@/components/ui/favorite-button'
import { formatLaunchDateSummary } from '@/utils/date'
import { useSingleFavorite } from '@/facades/use-favorites-facade'
import { cn } from '@/utils/cn'

interface LaunchRowProps {
  launch: Launch
  isCompareSelected?: boolean
  canAddToCompare?: boolean
  onCompareToggle?: (launch: Launch) => void
}

export function LaunchRow({
  launch,
  isCompareSelected = false,
  canAddToCompare = true,
  onCompareToggle,
}: LaunchRowProps) {
  const { isFavorite, toggle } = useSingleFavorite(launch)

  return (
    <div
      className={cn(
        'group relative flex h-[72px] items-center border-b border-white/6 px-4 transition-colors',
        isCompareSelected ? 'bg-blue-600/8' : 'hover:bg-white/[0.04]',
      )}
    >
      <Link
        href={`/launches/${launch.id}`}
        className="absolute inset-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-blue-500"
        aria-label={`${launch.name} — view details`}
      />

      <div className="relative mr-3 h-10 w-10 shrink-0 overflow-hidden rounded-lg bg-white/8">
        {launch.links.patch.small ? (
          <Image
            src={launch.links.patch.small}
            alt=""
            fill
            className="object-contain p-0.5"
            sizes="40px"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center">
            <Rocket size={16} className="text-zinc-600" aria-hidden="true" />
          </div>
        )}
      </div>

      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-semibold text-white transition-colors group-hover:text-blue-300">
          {launch.name}
        </p>
        <p className="mt-0.5 truncate text-xs text-zinc-500">
          {formatLaunchDateSummary(launch.date_utc, launch.date_precision)}
        </p>
      </div>

      <span className="mr-4 hidden text-xs text-zinc-500 sm:block">
        #{launch.flight_number}
      </span>

      <div className="mr-3 hidden sm:block">
        <LaunchStatusBadge upcoming={launch.upcoming} success={launch.success} />
      </div>

      {/* z-10 so buttons sit above the link */}
      <div className="relative z-10 flex items-center gap-1">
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
  )
}
