import { SPACEX_API_BASE } from '@/config/site'
import type { Rocket } from '@/types'
import { apiFetch } from './client'

export async function fetchRocketById(id: string): Promise<Rocket> {
  return apiFetch<Rocket>(`${SPACEX_API_BASE}/rockets/${id}`)
}
