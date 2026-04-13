'use client'

import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'
import type { Launch } from '@/types'

interface FavoritesState {
  favorites: Launch[]
  hasHydrated: boolean
  setHasHydrated: (hasHydrated: boolean) => void
  toggleFavorite: (launch: Launch) => void
  removeFavorite: (id: string) => void
}

const STORAGE_KEY = 'spacex-favorites'

export const useFavoritesStore = create<FavoritesState>()(
  persist(
    (set, get) => ({
      favorites: [],
      hasHydrated: false,
      setHasHydrated: (hasHydrated) => set({ hasHydrated }),
      toggleFavorite: (launch) => {
        const favorites = get().favorites
        const exists = favorites.some((favorite) => favorite.id === launch.id)

        set({
          favorites: exists
            ? favorites.filter((favorite) => favorite.id !== launch.id)
            : [...favorites, launch],
        })
      },
      removeFavorite: (id) => {
        set({
          favorites: get().favorites.filter((favorite) => favorite.id !== id),
        })
      },
    }),
    {
      name: STORAGE_KEY,
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ favorites: state.favorites }),
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true)
      },
    },
  ),
)
