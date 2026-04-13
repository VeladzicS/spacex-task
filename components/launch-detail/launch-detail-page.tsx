'use client'

import { m } from 'framer-motion'
import type { Launch, Rocket, Launchpad } from '@/types'
import { LaunchHero } from './launch-hero'
import { LaunchStats } from './launch-stats'
import { LaunchLinks } from './launch-links'
import { LaunchGallery } from './launch-gallery'
import { RocketSection } from './rocket-section'
import { LaunchpadSection } from './launchpad-section'

interface LaunchDetailPageProps {
  launch: Launch
  rocket: Rocket | null
  launchpad: Launchpad | null
}

const fadeIn = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.3 },
}

export function LaunchDetailPage({
  launch,
  rocket,
  launchpad,
}: LaunchDetailPageProps) {
  return (
    <article id="main-content" aria-label={`${launch.name} launch details`}>
      <LaunchHero launch={launch} />

      <div className="mx-auto max-w-7xl space-y-8 px-4 py-8 sm:px-6">
        <m.div {...fadeIn} transition={{ ...fadeIn.transition, delay: 0.05 }}>
          <LaunchStats launch={launch} />
        </m.div>

        <m.div {...fadeIn} transition={{ ...fadeIn.transition, delay: 0.1 }}>
          <LaunchLinks links={launch.links} />
        </m.div>

        <div className="grid gap-6 lg:grid-cols-2">
          {rocket && (
            <m.div {...fadeIn} transition={{ ...fadeIn.transition, delay: 0.15 }}>
              <RocketSection rocket={rocket} />
            </m.div>
          )}
          {launchpad && (
            <m.div {...fadeIn} transition={{ ...fadeIn.transition, delay: 0.2 }}>
              <LaunchpadSection launchpad={launchpad} />
            </m.div>
          )}
        </div>

        <m.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.25 }}
        >
          <LaunchGallery
            flickr={launch.links.flickr}
            missionName={launch.name}
          />
        </m.div>
      </div>
    </article>
  )
}
