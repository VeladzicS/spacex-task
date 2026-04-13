import { Rocket } from 'lucide-react'
import Link from 'next/link'
import { SITE_NAME } from '@/config/site'

export default function MainFooter() {
  return (
    <footer className="mt-auto border-t border-white/10 bg-zinc-950 py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <div className="flex items-center gap-2 text-zinc-400">
            <Rocket size={16} className="text-blue-400" aria-hidden="true" />
            <span className="text-sm font-medium">{SITE_NAME}</span>
          </div>

          <p className="text-center text-xs text-zinc-500">
            Data provided by the{' '}
            <Link
              href="https://github.com/r-spacex/SpaceX-API"
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-400 underline-offset-2 hover:underline"
            >
              SpaceX REST API
              <span className="sr-only"> (opens in new tab)</span>
            </Link>
            {' '}· Not affiliated with SpaceX
          </p>
        </div>
      </div>
    </footer>
  )
}
