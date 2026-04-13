import { formatDistanceToNowStrict, isValid, parseISO } from 'date-fns'
import { formatInTimeZone } from 'date-fns-tz'

const UTC_TIME_ZONE = 'UTC'

function parseDate(value: string): Date | null {
  const date = parseISO(value)
  return isValid(date) ? date : null
}

export function formatLaunchDate(dateUtc: string, precision: string = 'day'): string {
  const date = parseDate(dateUtc)

  if (!date) {
    return 'Unknown date'
  }

  if (precision === 'year') {
    return formatInTimeZone(date, UTC_TIME_ZONE, 'yyyy')
  }

  if (precision === 'half') {
    const month = Number(formatInTimeZone(date, UTC_TIME_ZONE, 'M'))
    const half = month <= 6 ? 'H1' : 'H2'

    return `${half} ${formatInTimeZone(date, UTC_TIME_ZONE, 'yyyy')}`
  }

  if (precision === 'quarter') {
    const month = Number(formatInTimeZone(date, UTC_TIME_ZONE, 'M'))
    const quarter = Math.ceil(month / 3)

    return `Q${quarter} ${formatInTimeZone(date, UTC_TIME_ZONE, 'yyyy')}`
  }

  if (precision === 'month') {
    return formatInTimeZone(date, UTC_TIME_ZONE, 'MMMM yyyy')
  }

  if (precision === 'hour') {
    return `${formatInTimeZone(date, UTC_TIME_ZONE, "MMM d, yyyy 'at' h:mm a")} UTC`
  }

  return formatInTimeZone(date, UTC_TIME_ZONE, 'MMM d, yyyy')
}

export function formatLaunchDateSummary(dateUtc: string, precision: string = 'day'): string {
  if (precision === 'hour') {
    return formatLaunchDate(dateUtc, 'day')
  }

  return formatLaunchDate(dateUtc, precision)
}

export function formatHumanDate(dateUtc: string): string {
  const date = parseDate(dateUtc)

  if (!date) {
    return 'Unknown date'
  }

  return formatInTimeZone(date, UTC_TIME_ZONE, 'MMM d, yyyy')
}

export function formatRelativeDate(dateUtc: string): string {
  const date = parseDate(dateUtc)

  if (!date) {
    return 'Unknown date'
  }

  const relative = formatDistanceToNowStrict(date, { addSuffix: true })

  if (relative === '0 seconds ago') {
    return 'Today'
  }

  return relative
}

export function isUpcoming(dateUtc: string): boolean {
  const date = parseDate(dateUtc)

  if (!date) {
    return false
  }

  return date.getTime() > Date.now()
}

export function toISODateString(date: Date): string {
  return date.toISOString().split('T')[0]
}
