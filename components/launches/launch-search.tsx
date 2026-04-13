import { Search, X } from 'lucide-react'

interface LaunchSearchProps {
  value: string
  onChange: (value: string) => void
}

export function LaunchSearch({ value, onChange }: LaunchSearchProps) {
  return (
    <div className="relative">
      <Search
        size={15}
        className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500"
        aria-hidden="true"
      />
      <input
        type="search"
        role="searchbox"
        aria-label="Search launches by mission name"
        placeholder="Search missions..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="h-9 w-full rounded-lg border border-white/10 bg-white/6 pl-9 pr-9 text-sm text-white placeholder-zinc-500 transition-colors focus:border-blue-500/60 focus:bg-white/8 focus:outline-none"
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange('')}
          aria-label="Clear search"
          className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded text-zinc-500 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-500"
        >
          <X size={14} aria-hidden="true" />
        </button>
      )}
    </div>
  )
}
