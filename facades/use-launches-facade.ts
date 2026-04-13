'use client'

import { useCallback, useState } from 'react'
import { keepPreviousData, useInfiniteQuery } from '@tanstack/react-query'
import { useDebounce } from '@/hooks/use-debounce'
import { DEFAULT_LAUNCH_FILTERS, type Launch, type LaunchFilters } from '@/types'
import { launchesQuery } from '@/lib/queries/launches.queries'

export interface LaunchesFacadeReturn {
  launches: Launch[]
  totalCount: number
  isLoading: boolean
  isFetching: boolean
  isFetchingNextPage: boolean
  hasNextPage: boolean
  error: Error | null
  filters: LaunchFilters
  search: string
  setFilters: (filters: LaunchFilters) => void
  updateFilter: <K extends keyof LaunchFilters>(key: K, value: LaunchFilters[K]) => void
  setSearch: (search: string) => void
  fetchNextPage: () => void
  refetch: () => void
}

export function useLaunchesFacade(): LaunchesFacadeReturn {
  const [filters, setFilters] = useState<LaunchFilters>(DEFAULT_LAUNCH_FILTERS)
  const [search, setSearch] = useState('')
  const debouncedSearch = useDebounce(search, 500)

  const query = useInfiniteQuery({
    ...launchesQuery(filters, debouncedSearch),
    placeholderData: keepPreviousData,
  })

  const updateFilter = useCallback(
    <K extends keyof LaunchFilters>(key: K, value: LaunchFilters[K]) => {
      setFilters((prev) => ({ ...prev, [key]: value }))
    },
    [],
  )

  const launches = query.data?.pages.flatMap((p) => p.docs) ?? []
  const totalCount = query.data?.pages[0]?.totalDocs ?? 0

  return {
    launches,
    totalCount,
    isLoading: query.isLoading,
    isFetching: query.isFetching,
    isFetchingNextPage: query.isFetchingNextPage,
    hasNextPage: query.hasNextPage ?? false,
    error: query.error,
    filters,
    search,
    setFilters,
    updateFilter,
    setSearch,
    fetchNextPage: query.fetchNextPage,
    refetch: query.refetch,
  }
}
