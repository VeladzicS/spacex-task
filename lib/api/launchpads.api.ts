import { SPACEX_API_BASE } from '@/config/site'
import type { Launchpad } from '@/types'
import { apiFetch } from './client'

export async function fetchLaunchpadById(id: string): Promise<Launchpad> {
  return apiFetch<Launchpad>(`${SPACEX_API_BASE}/launchpads/${id}`)
}
