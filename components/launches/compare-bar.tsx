'use client'

import Link from 'next/link'
import Image from 'next/image'
import { X, ArrowLeftRight } from 'lucide-react'
import { m, AnimatePresence } from 'framer-motion'
import type { Launch } from '@/types'

interface CompareBarProps {
  selected: Launch[]
  compareUrl: string | null
  onRemove: (launch: Launch) => void
  onClear: () => void
}

const INITIALS_COLORS = [
  'bg-blue-700', 'bg-violet-700', 'bg-emerald-700',
  'bg-amber-700', 'bg-rose-700', 'bg-cyan-700',
]

function getLaunchInitials(name: string): string {
  const words = name.trim().split(/[\s\-_]+/)
  if (words.length === 1) return name.slice(0, 2).toUpperCase()
  return (words[0][0] + words[1][0]).toUpperCase()
}

function getLaunchColor(name: string): string {
  return INITIALS_COLORS[name.charCodeAt(0) % INITIALS_COLORS.length]
}

function MiniLaunch({
  launch,
  onRemove,
}: {
  launch: Launch
  onRemove: () => void
}) {
  const thumbnail =
    launch.links.patch.small ??
    launch.links.flickr.small[0] ??
    null

  return (
    <div className="flex items-center gap-2 rounded-lg bg-white/8 px-2 py-1">
      <div className="relative h-7 w-7 shrink-0 overflow-hidden rounded">
        {thumbnail ? (
          <Image
            src={thumbnail}
            alt={launch.name}
            fill
            className="object-contain"
            sizes="28px"
          />
        ) : (
          <div className={`flex h-full w-full items-center justify-center ${getLaunchColor(launch.name)}`}>
            <span className="text-[9px] font-bold leading-none text-white">
              {getLaunchInitials(launch.name)}
            </span>
          </div>
        )}
      </div>
      {/* name hidden on mobile */}
      <span className="hidden max-w-[120px] truncate text-xs font-medium text-white sm:inline">
        {launch.name}
      </span>
      <button
        type="button"
        onClick={onRemove}
        aria-label={`Remove ${launch.name} from comparison`}
        className="rounded text-zinc-500 hover:text-white focus-visible:outline focus-visible:outline-1 focus-visible:outline-blue-500"
      >
        <X size={13} aria-hidden="true" />
      </button>
    </div>
  )
}

function EmptySlot({ label }: { label: string }) {
  return (
    <div className="flex h-8 items-center rounded-lg border border-dashed border-white/20 px-2 text-xs text-zinc-500 sm:h-9 sm:px-3">
      <span className="hidden sm:inline">{label}</span>
      <span className="sm:hidden">···</span>
    </div>
  )
}

export function CompareBar({
  selected,
  compareUrl,
  onRemove,
  onClear,
}: CompareBarProps) {
  return (
    <AnimatePresence>
      {selected.length > 0 && (
        <m.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 400, damping: 30 }}
          className="fixed bottom-4 left-1/2 z-40 w-max max-w-[calc(100vw-2rem)] -translate-x-1/2"
          role="status"
          aria-live="polite"
          aria-label="Compare selection"
        >
          <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-zinc-900/95 px-3 py-2 shadow-2xl backdrop-blur-md sm:gap-3 sm:px-4 sm:py-2.5">
            <ArrowLeftRight size={15} className="shrink-0 text-blue-400" aria-hidden="true" />

            <div className="flex items-center gap-2">
              {selected[0] ? (
                <MiniLaunch launch={selected[0]} onRemove={() => onRemove(selected[0])} />
              ) : (
                <EmptySlot label="Pick launch 1" />
              )}

              <span className="text-xs text-zinc-500">vs</span>

              {selected[1] ? (
                <MiniLaunch launch={selected[1]} onRemove={() => onRemove(selected[1])} />
              ) : (
                <EmptySlot label="Pick launch 2" />
              )}
            </div>

            {compareUrl ? (
              <Link
                href={compareUrl}
                className="inline-flex h-8 items-center rounded-lg bg-blue-600 px-3 text-xs font-semibold text-white transition-colors hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-500"
              >
                Compare
              </Link>
            ) : (
              <span className="hidden text-xs text-zinc-500 sm:inline">Select one more</span>
            )}

            <button
              type="button"
              onClick={onClear}
              aria-label="Clear comparison selection"
              className="ml-1 rounded text-zinc-500 hover:text-zinc-400 focus-visible:outline focus-visible:outline-1 focus-visible:outline-blue-500"
            >
              <X size={15} aria-hidden="true" />
            </button>
          </div>
        </m.div>
      )}
    </AnimatePresence>
  )
}
