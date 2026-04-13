import Link from 'next/link'
import { Bookmark } from 'lucide-react'

export function FavoritesEmpty() {
  return (
    <div className="flex flex-col items-center justify-center gap-5 rounded-xl border border-white/10 bg-white/4 px-8 py-20 text-center">
      <Bookmark size={44} className="text-zinc-700" aria-hidden="true" />
      <div className="space-y-1">
        <p className="text-base font-semibold text-zinc-300">No favorites yet</p>
        <p className="text-sm text-zinc-500">
          Browse launches and bookmark the ones you want to keep track of.
        </p>
      </div>
      <Link
        href="/"
        className="inline-flex h-9 items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 text-sm font-medium text-white transition-colors hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
      >
        Browse launches
      </Link>
    </div>
  )
}
