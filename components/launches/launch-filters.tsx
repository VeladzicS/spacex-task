import { cn } from '@/utils/cn'
import type { LaunchFilters } from '@/types'
import { DateRangeFilter } from './date-range-filter'

interface LaunchFiltersProps {
  filters: LaunchFilters
  onUpdate: <K extends keyof LaunchFilters>(key: K, value: LaunchFilters[K]) => void
}

const statusOptions: { value: LaunchFilters['status']; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'upcoming', label: 'Upcoming' },
  { value: 'past', label: 'Past' },
]

const successOptions: { value: LaunchFilters['success']; label: string }[] = [
  { value: 'all', label: 'Any result' },
  { value: 'success', label: 'Success' },
  { value: 'failure', label: 'Failed' },
]

function FilterPill<T extends string>({
  options,
  value,
  onChange,
  label,
}: {
  options: { value: T; label: string }[]
  value: T
  onChange: (v: T) => void
  label: string
}) {
  return (
    <fieldset>
      <legend className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-zinc-500">
        {label}
      </legend>
      <div className="flex gap-1" role="group" aria-label={label}>
        {options.map((opt) => (
          <button
            key={opt.value}
            type="button"
            onClick={() => onChange(opt.value)}
            aria-pressed={value === opt.value}
            className={cn(
              'h-9 rounded-md px-3.5 text-sm font-medium transition-colors',
              value === opt.value
                ? 'bg-blue-600 text-white'
                : 'bg-white/8 text-zinc-400 hover:bg-white/12 hover:text-white',
            )}
          >
            {opt.label}
          </button>
        ))}
      </div>
    </fieldset>
  )
}

export function LaunchFilters({ filters, onUpdate }: LaunchFiltersProps) {
  return (
    <div className="flex flex-wrap items-end gap-4">
      <FilterPill
        label="Status"
        options={statusOptions}
        value={filters.status}
        onChange={(v) => onUpdate('status', v)}
      />
      <FilterPill
        label="Result"
        options={successOptions}
        value={filters.success}
        onChange={(v) => onUpdate('success', v)}
      />

      <DateRangeFilter
        dateFrom={filters.dateFrom}
        dateTo={filters.dateTo}
        onUpdate={onUpdate}
      />
    </div>
  )
}
