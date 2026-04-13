import type { Metadata } from 'next'
import { FavoritesPage } from '@/components/favorites/favorites-page'

export const metadata: Metadata = {
  title: 'Favorites',
  description: 'Your saved SpaceX launches.',
}

export default function Page() {
  return <FavoritesPage />
}
