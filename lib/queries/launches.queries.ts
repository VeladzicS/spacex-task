import { infiniteQueryOptions } from '@tanstack/react-query'
import { fetchLaunches } from '@/lib/api/launches.api'
import type { LaunchFilters } from '@/types'

export const launchesQuery = (filters: LaunchFilters, search: string) =>
  infiniteQueryOptions({
    queryKey: ['launches', filters, search] as const,
    queryFn: ({ pageParam }) => fetchLaunches(filters, search, pageParam as number),
    initialPageParam: 0,
    getNextPageParam: (lastPage, allPages) =>
      lastPage.hasNextPage ? allPages.length : undefined,
    staleTime: 60_000,
  })
