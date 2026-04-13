import Link from 'next/link'
import { Rocket } from 'lucide-react'

export default function NotFound() {
  return (
    <div
      id="main-content"
      className="flex flex-col items-center justify-center gap-6 py-32 text-center"
    >
      <Rocket size={52} className="text-zinc-700" aria-hidden="true" />
      <div className="space-y-2">
        <h1 className="text-3xl font-bold text-white">404</h1>
        <p className="text-base text-zinc-400">
          This page drifted into deep space.
        </p>
      </div>
      <Link
        href="/"
        className="inline-flex h-9 items-center justify-center rounded-lg bg-blue-600 px-5 text-sm font-medium text-white transition-colors hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
      >
        Back to launches
      </Link>
    </div>
  )
}
