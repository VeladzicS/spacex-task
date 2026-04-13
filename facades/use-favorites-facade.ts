'use client'

import { useEffect } from 'react'
import type { Launch } from '@/types'
import { useFavoritesStore } from '@/stores/favorites-store'

function useFavoritesStorageSync() {
  useEffect(() => {
    void useFavoritesStore.persist.rehydrate()

    const handleStorage = () => {
      void useFavoritesStore.persist.rehydrate()
    }

    window.addEventListener('storage', handleStorage)

    return () => {
      window.removeEventListener('storage', handleStorage)
    }
  }, [])
}

export function useFavoritesFacade() {
  useFavoritesStorageSync()

  const favorites = useFavoritesStore((state) => state.favorites)
  const mounted = useFavoritesStore((state) => state.hasHydrated)
  const toggle = useFavoritesStore((state) => state.toggleFavorite)
  const remove = useFavoritesStore((state) => state.removeFavorite)

  const isFavorite = (id: string) => {
    if (!mounted) return false
    return favorites.some((favorite) => favorite.id === id)
  }

  return { favorites, isFavorite, toggle, remove, mounted }
}

export function useFavoritesCount(): number {
  useFavoritesStorageSync()
  return useFavoritesStore((state) => state.favorites.length)
}

export function useSingleFavorite(launch: Launch) {
  useFavoritesStorageSync()

  const fav = useFavoritesStore((state) =>
    state.favorites.some((favorite) => favorite.id === launch.id),
  )
  const toggleFavorite = useFavoritesStore((state) => state.toggleFavorite)

  const toggle = () => {
    toggleFavorite(launch)
  }

  return { isFavorite: fav, toggle }
}
