'use client'

import { Loader2, Rocket } from 'lucide-react'
import { useLaunchesFacade } from '@/facades/use-launches-facade'
import { useWindowVirtualList } from '@/hooks/use-window-virtual-list'
import { useCompareFacade } from '@/facades/use-compare-facade'
import { LaunchRow } from './launch-row'
import { LaunchFilters } from './launch-filters'
import { LaunchSearch } from './launch-search'
import { LaunchSort } from './launch-sort'
import { LaunchesSkeletonList } from './launch-skeleton'
import { CompareBar } from './compare-bar'
import { StatsPanel } from '@/components/charts/stats-panel'
import { ErrorState } from '@/components/ui/error-state'
import { EmptyState } from '@/components/ui/empty-state'

const ROW_HEIGHT = 72

export function LaunchesPage() {
  const {
    launches,
    totalCount,
    isLoading,
    isFetching,
    isFetchingNextPage,
    hasNextPage,
    error,
    filters,
    search,
    updateFilter,
    setSearch,
    fetchNextPage,
    refetch,
  } = useLaunchesFacade()

  const { selected, isSelected, toggle, clear, canAdd, compareUrl } = useCompareFacade()

  const { listRef, virtualItems, totalSize, listOffset } = useWindowVirtualList({
    count: launches.length,
    rowHeight: ROW_HEIGHT,
    onEndReached: hasNextPage && !isFetchingNextPage ? fetchNextPage : undefined,
  })

  return (
    <section
      id="main-content"
      aria-label="Launches"
      className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10"
    >
      <div className="mb-6">
        <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
          Launches
        </h1>
        {!isLoading && !error && (
          <p className="mt-1 text-sm text-zinc-500">
            {totalCount.toLocaleString()} missions found
          </p>
        )}
      </div>

      <div className="mb-4">
        <StatsPanel />
      </div>

      <div className="mb-6 space-y-4 rounded-xl border border-white/8 bg-white/4 p-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="flex-1">
            <LaunchSearch value={search} onChange={setSearch} />
          </div>
          <LaunchSort value={filters.sort} onChange={(v) => updateFilter('sort', v)} />
        </div>
        <LaunchFilters filters={filters} onUpdate={updateFilter} />
      </div>

      {isLoading ? (
        <LaunchesSkeletonList />
      ) : error ? (
        <ErrorState
          title="Failed to load launches"
          message={(error as Error).message}
          onRetry={refetch}
        />
      ) : launches.length === 0 ? (
        <EmptyState
          icon={Rocket}
          title="No launches found"
          description="Try adjusting your filters or search query."
        />
      ) : (
        <div
          ref={listRef}
          className={`overflow-hidden rounded-xl border border-white/8 transition-opacity duration-200 ${isFetching && !isFetchingNextPage ? 'opacity-50' : 'opacity-100'}`}
        >
          <div style={{ height: totalSize }} className="relative">
            {virtualItems.map((item) => (
              <div
                key={item.key}
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: '100%',
                  height: item.size,
                  transform: `translateY(${item.start - listOffset}px)`,
                }}
              >
                <LaunchRow
                  launch={launches[item.index]}
                  isCompareSelected={isSelected(launches[item.index].id)}
                  canAddToCompare={canAdd}
                  onCompareToggle={toggle}
                />
              </div>
            ))}
          </div>

          {isFetchingNextPage && (
            <div className="flex justify-center border-t border-white/6 py-4">
              <Loader2 size={18} className="animate-spin text-zinc-500" aria-label="Loading more launches" />
            </div>
          )}
        </div>
      )}

      <CompareBar
        selected={selected}
        compareUrl={compareUrl}
        onRemove={toggle}
        onClear={clear}
      />
    </section>
  )
}
