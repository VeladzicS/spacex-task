import { SPACEX_API_BASE } from '@/config/site'
import type { SpaceXResponse } from '@/types'
import { apiFetch } from './client'

export interface LaunchStatItem {
  date_utc: string
  success: boolean | null
  upcoming: boolean
  flight_number: number
}

export async function fetchAllLaunchesForStats(): Promise<LaunchStatItem[]> {
  const res = await apiFetch<SpaceXResponse<LaunchStatItem>>(
    `${SPACEX_API_BASE}/launches/query`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        query: {},
        options: {
          limit: 300,
          offset: 0,
          sort: { date_utc: 'asc' },
          select: { date_utc: 1, success: 1, upcoming: 1, flight_number: 1 },
        },
      }),
    },
  )
  return res.docs
}
