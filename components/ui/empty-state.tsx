import type { LucideIcon } from 'lucide-react'
import { Search } from 'lucide-react'

interface EmptyStateProps {
  icon?: LucideIcon
  title?: string
  description?: string
  action?: React.ReactNode
}

export function EmptyState({
  icon: Icon = Search,
  title = 'Nothing found',
  description = 'No results match your current filters.',
  action,
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center gap-4 rounded-xl border border-white/10 bg-white/5 px-8 py-16 text-center">
      <Icon size={40} className="text-zinc-600" aria-hidden="true" />
      <div className="space-y-1">
        <p className="text-base font-semibold text-zinc-300">{title}</p>
        <p className="text-sm text-zinc-500">{description}</p>
      </div>
      {action}
    </div>
  )
}
