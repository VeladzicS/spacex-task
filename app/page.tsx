import type { Metadata } from 'next'
import { LaunchesPage } from '@/components/launches/launches-page'

export const metadata: Metadata = {
  title: 'Launches',
  description: 'Browse all SpaceX launches. Filter by status, date, and mission success.',
}

export default function HomePage() {
  return <LaunchesPage />
}
