import { SPACEX_API_BASE, DEFAULT_PAGE_SIZE } from '@/config/site'
import type { Launch, LaunchFilters, SpaceXResponse } from '@/types'
import { apiFetch } from './client'

function buildSortQuery(
  sort: LaunchFilters['sort'],
): Record<string, 'asc' | 'desc'> {
  switch (sort) {
    case 'date_asc':
      return { date_utc: 'asc' }
    case 'name_asc':
      return { name: 'asc' }
    case 'name_desc':
      return { name: 'desc' }
    case 'date_desc':
    default:
      return { date_utc: 'desc' }
  }
}

export async function fetchLaunches(
  filters: LaunchFilters,
  search: string,
  page: number,
): Promise<SpaceXResponse<Launch>> {
  const query: Record<string, unknown> = {}

  if (filters.status === 'upcoming') {
    query.upcoming = true
  } else if (filters.status === 'past') {
    query.upcoming = false
  }

  if (filters.success === 'success') {
    query.success = true
  } else if (filters.success === 'failure') {
    query.success = false
  }

  if (search.trim()) {
    query.name = { $regex: search.trim(), $options: 'i' }
  }

  const dateFilter: Record<string, string> = {}
  if (filters.dateFrom) dateFilter.$gte = new Date(filters.dateFrom).toISOString()
  if (filters.dateTo) dateFilter.$lte = new Date(filters.dateTo + 'T23:59:59Z').toISOString()
  if (Object.keys(dateFilter).length > 0) query.date_utc = dateFilter

  return apiFetch<SpaceXResponse<Launch>>(
    `${SPACEX_API_BASE}/launches/query`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        query,
        options: {
          limit: DEFAULT_PAGE_SIZE,
          offset: page * DEFAULT_PAGE_SIZE,
          sort: buildSortQuery(filters.sort),
        },
      }),
    },
  )
}

export async function fetchLaunchById(id: string): Promise<Launch> {
  return apiFetch<Launch>(`${SPACEX_API_BASE}/launches/${id}`)
}
