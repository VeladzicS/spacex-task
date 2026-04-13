'use client'

import { useEffect } from 'react'
import { AlertTriangle, RefreshCw } from 'lucide-react'

interface ErrorProps {
  error: Error & { digest?: string }
  reset: () => void
}

export default function GlobalError({ error, reset }: ErrorProps) {
  useEffect(() => {
    // Log to an error reporting service in production
    console.error(error)
  }, [error])

  return (
    <div
      id="main-content"
      role="alert"
      className="flex flex-col items-center justify-center gap-5 py-32 text-center"
    >
      <AlertTriangle size={44} className="text-red-400" aria-hidden="true" />
      <div className="space-y-1">
        <h1 className="text-xl font-bold text-white">Something went wrong</h1>
        <p className="text-sm text-zinc-400">
          {error.message ?? 'An unexpected error occurred.'}
        </p>
        {error.digest && (
          <p className="font-mono text-xs text-zinc-600">ID: {error.digest}</p>
        )}
      </div>
      <button
        type="button"
        onClick={reset}
        className="inline-flex items-center gap-2 rounded-lg bg-white/10 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
      >
        <RefreshCw size={14} aria-hidden="true" />
        Try again
      </button>
    </div>
  )
}
