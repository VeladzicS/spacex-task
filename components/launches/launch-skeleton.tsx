import { Skeleton } from '@/components/ui/skeleton'

export function LaunchSkeleton() {
  return (
    <div className="rounded-xl border border-white/8 bg-white/4 p-5">
      <div className="flex items-start gap-4">
        <Skeleton className="h-14 w-14 shrink-0 rounded-lg" />
        <div className="flex-1 space-y-2">
          <Skeleton className="h-5 w-3/4" />
          <Skeleton className="h-4 w-1/2" />
        </div>
        <Skeleton className="h-6 w-16 rounded-full" />
      </div>
      <div className="mt-4 space-y-2">
        <Skeleton className="h-3.5 w-full" />
        <Skeleton className="h-3.5 w-4/5" />
      </div>
      <div className="mt-4 flex items-center gap-2">
        <Skeleton className="h-6 w-20 rounded-full" />
        <Skeleton className="h-6 w-24 rounded-full" />
      </div>
    </div>
  )
}

function LaunchRowSkeleton() {
  return (
    <div className="flex h-[72px] items-center border-b border-white/6 px-4">
      <Skeleton className="mr-3 h-10 w-10 shrink-0 rounded-lg" />
      <div className="flex-1 space-y-2">
        <Skeleton className="h-4 w-44" />
        <Skeleton className="h-3 w-28" />
      </div>
      <Skeleton className="mr-4 hidden h-3.5 w-8 sm:block" />
      <Skeleton className="mr-3 hidden h-6 w-16 rounded-full sm:block" />
      <div className="flex gap-1">
        <Skeleton className="h-8 w-8 rounded-full" />
        <Skeleton className="h-8 w-8 rounded-full" />
      </div>
    </div>
  )
}

export function LaunchesSkeletonList({ count = 15 }: { count?: number }) {
  return (
    <div className="overflow-hidden rounded-xl border border-white/8">
      {Array.from({ length: count }).map((_, i) => (
        <LaunchRowSkeleton key={i} />
      ))}
    </div>
  )
}
