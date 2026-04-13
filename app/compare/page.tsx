import { notFound, unstable_rethrow } from 'next/navigation'
import type { Metadata } from 'next'
import { headers } from 'next/headers'
import { fetchLaunchById } from '@/lib/api/launches.api'
import { fetchRocketById } from '@/lib/api/rockets.api'
import { fetchLaunchpadById } from '@/lib/api/launchpads.api'
import { ComparePage } from '@/components/compare/compare-page'
import type { Rocket, Launchpad } from '@/types'

interface PageProps {
  searchParams: Promise<{ a?: string; b?: string }>
}

export async function generateMetadata({ searchParams }: PageProps): Promise<Metadata> {
  const { a, b } = await searchParams
  if (!a || !b) return { title: 'Compare Launches' }

  try {
    const [launchA, launchB] = await Promise.all([
      fetchLaunchById(a),
      fetchLaunchById(b),
    ])
    return {
      title: `${launchA.name} vs ${launchB.name}`,
      description: `Side-by-side comparison of ${launchA.name} and ${launchB.name} SpaceX launches.`,
    }
  } catch {
    return { title: 'Compare Launches' }
  }
}

export default async function Page({ searchParams }: PageProps) {
  const { a, b } = await searchParams

  if (!a || !b) notFound()

  // unstable_rethrow re-throws Next.js internal errors (notFound, redirect)
  let launchA, launchB
  try {
    ;[launchA, launchB] = await Promise.all([
      fetchLaunchById(a),
      fetchLaunchById(b),
    ])
  } catch (err) {
    unstable_rethrow(err)
    notFound()
  }

  // Both are assigned if we reach here
  if (!launchA || !launchB) notFound()

  // Fetch supporting data in parallel
  const [rocketARes, rocketBRes, launchpadARes, launchpadBRes] =
    await Promise.allSettled([
      fetchRocketById(launchA.rocket),
      fetchRocketById(launchB.rocket),
      fetchLaunchpadById(launchA.launchpad),
      fetchLaunchpadById(launchB.launchpad),
    ])

  const headersList = await headers()
  const host = headersList.get('host') ?? 'localhost:3000'
  const protocol = host.startsWith('localhost') ? 'http' : 'https'
  const shareUrl = `${protocol}://${host}/compare?a=${a}&b=${b}`

  return (
    <ComparePage
      launchA={launchA}
      launchB={launchB}
      rocketA={rocketARes.status === 'fulfilled' ? (rocketARes.value as Rocket) : null}
      rocketB={rocketBRes.status === 'fulfilled' ? (rocketBRes.value as Rocket) : null}
      launchpadA={launchpadARes.status === 'fulfilled' ? (launchpadARes.value as Launchpad) : null}
      launchpadB={launchpadBRes.status === 'fulfilled' ? (launchpadBRes.value as Launchpad) : null}
      shareUrl={shareUrl}
    />
  )
}
