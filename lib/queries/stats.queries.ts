import { queryOptions } from '@tanstack/react-query'
import { fetchAllLaunchesForStats, type LaunchStatItem } from '@/lib/api/stats.api'

export interface YearStat {
  year: string
  total: number
  success: number
  failure: number
  upcoming: number
}

export interface OverallStats {
  total: number
  success: number
  failure: number
  upcoming: number
  successRate: number
}

function processStats(launches: LaunchStatItem[]): {
  byYear: YearStat[]
  overall: OverallStats
} {
  const yearMap = new Map<string, YearStat>()

  let success = 0
  let failure = 0
  let upcoming = 0

  for (const l of launches) {
    const year = new Date(l.date_utc).getUTCFullYear().toString()
    const entry = yearMap.get(year) ?? {
      year,
      total: 0,
      success: 0,
      failure: 0,
      upcoming: 0,
    }

    entry.total++
    if (l.upcoming) {
      entry.upcoming++
      upcoming++
    } else if (l.success === true) {
      entry.success++
      success++
    } else if (l.success === false) {
      entry.failure++
      failure++
    }

    yearMap.set(year, entry)
  }

  const byYear = Array.from(yearMap.values()).sort((a, b) =>
    a.year.localeCompare(b.year),
  )

  const total = success + failure + upcoming
  const successRate =
    success + failure > 0
      ? Math.round((success / (success + failure)) * 100)
      : 0

  return {
    byYear,
    overall: { total, success, failure, upcoming, successRate },
  }
}

export const statsQuery = () =>
  queryOptions({
    queryKey: ['launch-stats'] as const,
    queryFn: fetchAllLaunchesForStats,
    staleTime: 10 * 60_000,
    select: processStats,
  })
