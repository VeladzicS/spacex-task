'use client'

import { Suspense } from 'react'
import { LazyMotion, domAnimation, MotionConfig } from 'framer-motion'
import type { ReactNode } from 'react'
import MainHeader from './main-header'
import MainFooter from './main-footer'

interface ClientLayoutProps {
  children: ReactNode
}

// usePathname inside MainHeader requires a Suspense boundary
function HeaderFallback() {
  return (
    <header className="fixed top-0 left-0 z-50 w-full border-b border-white/10 bg-zinc-950/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
        <div className="h-6 w-36 rounded animate-pulse bg-white/10" />
        <div className="flex gap-2">
          <div className="h-8 w-20 rounded-lg animate-pulse bg-white/10" />
          <div className="h-8 w-24 rounded-lg animate-pulse bg-white/10" />
        </div>
      </div>
    </header>
  )
}

export default function ClientLayout({ children }: ClientLayoutProps) {
  return (
    <LazyMotion features={domAnimation}>
      <MotionConfig reducedMotion="user">
        <div className="flex min-h-screen flex-col bg-zinc-950 text-white">
          <Suspense fallback={<HeaderFallback />}>
            <MainHeader />
          </Suspense>
          <main className="flex-1 pt-[57px]">{children}</main>
          <MainFooter />
        </div>
      </MotionConfig>
    </LazyMotion>
  )
}
