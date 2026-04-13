import { cn } from '@/utils/cn'

type BadgeVariant = 'success' | 'failure' | 'upcoming' | 'unknown' | 'default'

interface BadgeProps {
  variant?: BadgeVariant
  children: React.ReactNode
  className?: string
}

const variantStyles: Record<BadgeVariant, string> = {
  success: 'bg-emerald-500/15 text-emerald-400 ring-1 ring-emerald-500/30',
  failure: 'bg-red-500/15 text-red-400 ring-1 ring-red-500/30',
  upcoming: 'bg-blue-500/15 text-blue-400 ring-1 ring-blue-500/30',
  unknown: 'bg-zinc-500/15 text-zinc-400 ring-1 ring-zinc-500/30',
  default: 'bg-zinc-500/15 text-zinc-400 ring-1 ring-zinc-500/30',
}

export function Badge({ variant = 'default', children, className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold',
        variantStyles[variant],
        className,
      )}
    >
      {children}
    </span>
  )
}

interface LaunchStatusBadgeProps {
  upcoming: boolean
  success: boolean | null
  className?: string
}

export function LaunchStatusBadge({
  upcoming,
  success,
  className,
}: LaunchStatusBadgeProps) {
  if (upcoming) {
    return (
      <Badge variant="upcoming" className={className}>
        Upcoming
      </Badge>
    )
  }
  if (success === true) {
    return (
      <Badge variant="success" className={className}>
        Success
      </Badge>
    )
  }
  if (success === false) {
    return (
      <Badge variant="failure" className={className}>
        Failed
      </Badge>
    )
  }
  return (
    <Badge variant="unknown" className={className}>
      Unknown
    </Badge>
  )
}
