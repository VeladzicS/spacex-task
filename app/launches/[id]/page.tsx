import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { fetchLaunchById } from '@/lib/api/launches.api'
import { fetchRocketById } from '@/lib/api/rockets.api'
import { fetchLaunchpadById } from '@/lib/api/launchpads.api'
import { LaunchDetailPage } from '@/components/launch-detail/launch-detail-page'
import { ApiError } from '@/lib/api/client'
import type { Rocket, Launchpad } from '@/types'

interface PageProps {
  params: Promise<{ id: string }>
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params
  try {
    const launch = await fetchLaunchById(id)
    return {
      title: launch.name,
      description:
        launch.details ??
        `SpaceX ${launch.name} launch — Flight #${launch.flight_number}`,
      openGraph: {
        title: launch.name,
        description: launch.details ?? undefined,
        images: launch.links.patch.large
          ? [{ url: launch.links.patch.large }]
          : undefined,
      },
    }
  } catch {
    return { title: 'Launch not found' }
  }
}

export default async function Page({ params }: PageProps) {
  const { id } = await params

  let launch
  try {
    launch = await fetchLaunchById(id)
  } catch (err) {
    if (err instanceof ApiError && err.status === 404) notFound()
    throw err
  }

  // Fetch rocket and launchpad in parallel
  const [rocket, launchpad] = await Promise.allSettled([
    fetchRocketById(launch.rocket),
    fetchLaunchpadById(launch.launchpad),
  ])

  return (
    <LaunchDetailPage
      launch={launch}
      rocket={rocket.status === 'fulfilled' ? (rocket.value as Rocket) : null}
      launchpad={
        launchpad.status === 'fulfilled' ? (launchpad.value as Launchpad) : null
      }
    />
  )
}
