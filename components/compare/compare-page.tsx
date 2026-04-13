'use client'

import Link from 'next/link'
import { ArrowLeft, Share2 } from 'lucide-react'
import { m } from 'framer-motion'
import { useCallback } from 'react'
import type { Launch, Rocket, Launchpad } from '@/types'
import { CompareColumn } from './compare-column'

interface ComparePageProps {
  launchA: Launch
  launchB: Launch
  rocketA: Rocket | null
  rocketB: Rocket | null
  launchpadA: Launchpad | null
  launchpadB: Launchpad | null
  shareUrl: string
}

export function ComparePage({
  launchA,
  launchB,
  rocketA,
  rocketB,
  launchpadA,
  launchpadB,
  shareUrl,
}: ComparePageProps) {
  const copyLink = useCallback(() => {
    navigator.clipboard.writeText(shareUrl).catch(() => {})
  }, [shareUrl])

  return (
    <section
      id="main-content"
      aria-label="Launch comparison"
      className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10"
    >
      {/* Header */}
      <div className="mb-6 flex items-start justify-between gap-4">
        <div>
          <Link
            href="/"
            className="mb-2 inline-flex items-center gap-1.5 text-sm text-zinc-400 transition-colors hover:text-white"
          >
            <ArrowLeft size={14} aria-hidden="true" />
            Back to launches
          </Link>
          <h1 className="text-xl font-bold text-white sm:text-2xl">
            Side-by-side comparison
          </h1>
        </div>

        {/* Share button */}
        <button
          type="button"
          onClick={copyLink}
          aria-label="Copy shareable link"
          title="Copy link to this comparison"
          className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/6 px-3 py-2 text-xs font-medium text-zinc-300 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
        >
          <Share2 size={13} aria-hidden="true" />
          Copy link
        </button>
      </div>

      {/* Columns */}
      <m.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="grid gap-4 sm:grid-cols-2"
      >
        <CompareColumn launch={launchA} rocket={rocketA} launchpad={launchpadA} />
        <CompareColumn launch={launchB} rocket={rocketB} launchpad={launchpadB} />
      </m.div>

    </section>
  )
}
