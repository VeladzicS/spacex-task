import { ArrowUpDown } from 'lucide-react'
import type { LaunchFilters } from '@/types'

interface LaunchSortProps {
  value: LaunchFilters['sort']
  onChange: (value: LaunchFilters['sort']) => void
}

const sortOptions: { value: LaunchFilters['sort']; label: string }[] = [
  { value: 'date_desc', label: 'Date: newest first' },
  { value: 'date_asc', label: 'Date: oldest first' },
  { value: 'name_asc', label: 'Name: A → Z' },
  { value: 'name_desc', label: 'Name: Z → A' },
]

export function LaunchSort({ value, onChange }: LaunchSortProps) {
  return (
    <div className="relative flex items-center">
      <ArrowUpDown
        size={13}
        className="pointer-events-none absolute left-2.5 text-zinc-500"
        aria-hidden="true"
      />
      <select
        aria-label="Sort launches"
        value={value}
        onChange={(e) => onChange(e.target.value as LaunchFilters['sort'])}
        className="h-9 appearance-none rounded-lg border border-white/10 bg-white/6 pl-8 pr-6 text-xs text-white focus:border-blue-500/60 focus:outline-none"
      >
        {sortOptions.map((opt) => (
          <option key={opt.value} value={opt.value} className="bg-zinc-900">
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  )
}
