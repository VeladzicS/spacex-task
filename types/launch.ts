export interface LaunchPatch {
  small: string | null
  large: string | null
}

export interface LaunchReddit {
  campaign: string | null
  launch: string | null
  media: string | null
  recovery: string | null
}

export interface LaunchFlickr {
  small: string[]
  original: string[]
}

export interface LaunchLinks {
  patch: LaunchPatch
  reddit: LaunchReddit
  flickr: LaunchFlickr
  presskit: string | null
  webcast: string | null
  youtube_id: string | null
  article: string | null
  wikipedia: string | null
}

export interface LaunchCore {
  core: string | null
  flight: number | null
  gridfins: boolean | null
  legs: boolean | null
  reused: boolean | null
  landing_attempt: boolean | null
  landing_success: boolean | null
  landing_type: string | null
  landpad: string | null
}

export interface LaunchCrew {
  crew: string
  role: string
}

export interface Fairings {
  reused: boolean | null
  recovery_attempt: boolean | null
  recovered: boolean | null
  ships: string[]
}

export interface Launch {
  id: string
  name: string
  date_utc: string
  date_unix: number
  date_local: string
  date_precision: 'half' | 'quarter' | 'year' | 'month' | 'day' | 'hour'
  upcoming: boolean
  success: boolean | null
  failure_reasons: { time: number; altitude: number | null; reason: string }[]
  details: string | null
  flight_number: number
  rocket: string
  launchpad: string
  links: LaunchLinks
  cores: LaunchCore[]
  crew: LaunchCrew[]
  ships: string[]
  capsules: string[]
  payloads: string[]
  fairings: Fairings | null
  auto_update: boolean
  net: boolean
  window: number | null
  static_fire_date_utc: string | null
  static_fire_date_unix: number | null
  tbd: boolean
}

export interface LaunchFilters {
  status: 'all' | 'upcoming' | 'past'
  success: 'all' | 'success' | 'failure'
  dateFrom: string
  dateTo: string
  sort: 'date_desc' | 'date_asc' | 'name_asc' | 'name_desc'
}

export const DEFAULT_LAUNCH_FILTERS: LaunchFilters = {
  status: 'all',
  success: 'all',
  dateFrom: '',
  dateTo: '',
  sort: 'date_desc',
}
