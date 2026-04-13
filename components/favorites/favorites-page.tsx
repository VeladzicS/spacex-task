'use client'

import { useState } from 'react'
import { m } from 'framer-motion'
import { useFavoritesFacade } from '@/facades/use-favorites-facade'
import { FavoriteCard } from './favorite-card'
import { FavoritesEmpty } from './favorites-empty'
import { LaunchSkeleton } from '@/components/launches/launch-skeleton'
import type { Launch } from '@/types'

export function FavoritesPage() {
  const { favorites, remove, mounted } = useFavoritesFacade()
  const [pendingRemoval, setPendingRemoval] = useState<Launch | null>(null)

  const closeDialog = () => setPendingRemoval(null)
  const confirmRemoval = () => {
    if (!pendingRemoval) return
    remove(pendingRemoval.id)
    setPendingRemoval(null)
  }

  return (
    <section
      id="main-content"
      aria-label="Favorites"
      className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10"
    >
      <div className="mb-6">
        <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
          Favorites
        </h1>
        {mounted && favorites.length > 0 && (
          <p className="mt-1 text-sm text-zinc-500">
            {favorites.length} saved {favorites.length === 1 ? 'launch' : 'launches'}
          </p>
        )}
      </div>

      {!mounted ? (
        <div className="space-y-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <LaunchSkeleton key={i} />
          ))}
        </div>
      ) : favorites.length === 0 ? (
        <FavoritesEmpty />
      ) : (
        <div
          className="space-y-3"
          aria-live="polite"
          aria-label={`${favorites.length} saved launches`}
        >
          {favorites.map((launch, index) => (
            <m.div
              key={launch.id}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 8 }}
              transition={{ duration: 0.2, delay: index * 0.04 }}
              layout
            >
              <FavoriteCard launch={launch} onRemoveRequest={setPendingRemoval} />
            </m.div>
          ))}
        </div>
      )}

      {pendingRemoval && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/75 px-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="remove-favorite-title"
          aria-describedby="remove-favorite-description"
          onClick={closeDialog}
        >
          <m.div
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            className="w-full max-w-sm rounded-2xl border border-white/10 bg-zinc-900 p-5 shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <h2 id="remove-favorite-title" className="text-lg font-semibold text-white">
              Remove favorite?
            </h2>
            <p
              id="remove-favorite-description"
              className="mt-2 text-sm leading-6 text-zinc-400"
            >
              <span className="font-medium text-zinc-200">{pendingRemoval.name}</span>{' '}
              will be removed from your saved launches.
            </p>
            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                onClick={closeDialog}
                className="rounded-lg border border-white/10 px-3 py-2 text-sm font-medium text-zinc-300 transition-colors hover:bg-white/6 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={confirmRemoval}
                className="rounded-lg bg-red-500 px-3 py-2 text-sm font-medium text-white transition-colors hover:bg-red-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-500"
              >
                Remove
              </button>
            </div>
          </m.div>
        </div>
      )}
    </section>
  )
}
