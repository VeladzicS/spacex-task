'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeft, Rocket } from 'lucide-react'
import { m } from 'framer-motion'
import type { Launch } from '@/types'
import { LaunchStatusBadge } from '@/components/ui/badge'
import { FavoriteButton } from '@/components/ui/favorite-button'
import { formatLaunchDate } from '@/utils/date'
import { useSingleFavorite } from '@/facades/use-favorites-facade'

interface LaunchHeroProps {
  launch: Launch
}

export function LaunchHero({ launch }: LaunchHeroProps) {
  const { isFavorite, toggle } = useSingleFavorite(launch)

  return (
    <m.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="border-b border-white/8 bg-gradient-to-b from-white/4 to-transparent pb-8"
    >
      <div className="mx-auto max-w-7xl px-4 pt-8 sm:px-6">
        {/* Back link */}
        <Link
          href="/"
          className="mb-6 inline-flex items-center gap-1.5 text-sm text-zinc-400 transition-colors hover:text-white"
          aria-label="Back to launches"
        >
          <ArrowLeft size={15} aria-hidden="true" />
          All launches
        </Link>

        <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
          {/* Mission patch */}
          <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-2xl bg-white/6 ring-1 ring-white/10">
            {launch.links.patch.large ? (
              <Image
                src={launch.links.patch.large}
                alt={`${launch.name} mission patch`}
                fill
                className="object-contain p-2"
                sizes="112px"
                priority
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center">
                <Rocket size={36} className="text-zinc-600" aria-hidden="true" />
              </div>
            )}
          </div>

          {/* Title area */}
          <div className="flex-1">
            <div className="flex flex-wrap items-start gap-3">
              <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                {launch.name}
              </h1>
              <LaunchStatusBadge
                upcoming={launch.upcoming}
                success={launch.success}
                className="mt-1"
              />
            </div>

            <p className="mt-2 text-sm text-zinc-400">
              {formatLaunchDate(launch.date_utc, launch.date_precision)}
              {' · '}
              Flight #{launch.flight_number}
            </p>

            {launch.details && (
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-zinc-300">
                {launch.details}
              </p>
            )}
          </div>

          <FavoriteButton isFavorite={isFavorite} onToggle={toggle} />
        </div>
      </div>
    </m.div>
  )
}
