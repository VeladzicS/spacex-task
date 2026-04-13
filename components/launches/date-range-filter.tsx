'use client'

import 'react-day-picker/style.css'

import { useMemo, useState } from 'react'
import { DayPicker } from 'react-day-picker'
import type { DateRange } from 'react-day-picker'
import { addYears, endOfYear, format, isSameDay, parseISO, startOfYear, subYears } from 'date-fns'
import * as Popover from '@radix-ui/react-popover'
import { CalendarIcon, ChevronDown, X } from 'lucide-react'
import { cn } from '@/utils/cn'
import type { LaunchFilters } from '@/types'

interface DateRangeFilterProps {
  dateFrom: string
  dateTo: string
  onUpdate: <K extends keyof LaunchFilters>(key: K, value: LaunchFilters[K]) => void
}

interface DatePreset {
  label: string
  getRange: () => DateRange | undefined
}

const PRESETS: DatePreset[] = [
  { label: 'All time', getRange: () => undefined },
  { label: 'This year', getRange: () => ({ from: startOfYear(new Date()), to: endOfYear(new Date()) }) },
  { label: 'Last 12 months', getRange: () => ({ from: subYears(new Date(), 1), to: new Date() }) },
  { label: 'Last 3 years', getRange: () => ({ from: subYears(new Date(), 3), to: new Date() }) },
  { label: 'Next 12 months', getRange: () => ({ from: new Date(), to: addYears(new Date(), 1) }) },
]

function toDate(value: string): Date | undefined {
  if (!value) return undefined
  const parsed = parseISO(value)
  return Number.isNaN(parsed.getTime()) ? undefined : parsed
}

function toFilterValue(value: Date | undefined): string {
  return value ? format(value, 'yyyy-MM-dd') : ''
}

function isSameRange(a: DateRange | undefined, b: DateRange | undefined): boolean {
  const sameFrom = a?.from && b?.from ? isSameDay(a.from, b.from) : a?.from === b?.from
  const sameTo = a?.to && b?.to ? isSameDay(a.to, b.to) : a?.to === b?.to
  return sameFrom && sameTo
}

function formatRangeLabel(range: DateRange | undefined): string {
  if (!range?.from) return 'All time'
  if (range.from && range.to) {
    return `${format(range.from, 'MMM d, yyyy')} – ${format(range.to, 'MMM d, yyyy')}`
  }
  return format(range.from, 'MMM d, yyyy')
}

export function DateRangeFilter({ dateFrom, dateTo, onUpdate }: DateRangeFilterProps) {
  const [open, setOpen] = useState(false)
  // pending = what the calendar shows, selected = what's committed to the filter
  const [pendingRange, setPendingRange] = useState<DateRange | undefined>(undefined)

  const selectedRange = useMemo<DateRange | undefined>(() => {
    const from = toDate(dateFrom)
    const to = toDate(dateTo)
    if (!from && !to) return undefined
    return { from, to }
  }, [dateFrom, dateTo])

  const label = formatRangeLabel(selectedRange)
  const hasValue = !!selectedRange?.from || !!selectedRange?.to

  function handleOpenChange(next: boolean) {
    if (next) {
      // Reset pending to the committed value each time the popover opens.
      setPendingRange(selectedRange)
    }
    setOpen(next)
  }

  function handleDaySelect(range: DateRange | undefined) {
    // rdp sets from === to on first click — treat as phase 1, wait for second
    const isFirstClick =
      range?.from && range?.to && isSameDay(range.from, range.to)

    if (isFirstClick) {
      setPendingRange({ from: range!.from, to: undefined })
      return
    }

    setPendingRange(range)

    // only commit when both dates are picked
    if (!range || (range.from && range.to)) {
      onUpdate('dateFrom', toFilterValue(range?.from))
      onUpdate('dateTo', toFilterValue(range?.to))
      setOpen(false)
    }
  }

  function applyPreset(range: DateRange | undefined) {
    onUpdate('dateFrom', toFilterValue(range?.from))
    onUpdate('dateTo', toFilterValue(range?.to))
    setOpen(false)
  }

  function clearRange() {
    onUpdate('dateFrom', '')
    onUpdate('dateTo', '')
    setOpen(false)
  }

  return (
    <fieldset>
      <legend className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-zinc-500">
        Date range
      </legend>

      <Popover.Root open={open} onOpenChange={handleOpenChange}>
        <Popover.Trigger asChild>
          <button
            type="button"
            className={cn(
              'flex h-9 items-center gap-1.5 rounded-md border px-3 text-sm font-medium transition-colors',
              hasValue
                ? 'border-blue-500/40 bg-blue-600/15 text-blue-300 hover:bg-blue-600/20'
                : 'border-white/10 bg-white/6 text-zinc-400 hover:bg-white/12 hover:text-white',
            )}
            aria-label="Select launch date range"
          >
            <CalendarIcon className="size-3.5 shrink-0" />
            <span className="max-w-52 truncate">{label}</span>
            {hasValue ? (
              <span
                role="button"
                tabIndex={0}
                aria-label="Clear date range"
                onClick={(e) => { e.preventDefault(); e.stopPropagation(); clearRange() }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); clearRange() }
                }}
                className="ml-0.5 rounded text-blue-400/70 hover:text-white"
              >
                <X className="size-3" />
              </span>
            ) : (
              <ChevronDown className={cn('size-3 shrink-0 transition-transform', open && 'rotate-180')} />
            )}
          </button>
        </Popover.Trigger>

        <Popover.Portal>
          <Popover.Content
            align="start"
            sideOffset={6}

            className="z-50 overflow-hidden rounded-xl border border-white/10 bg-zinc-900 shadow-2xl shadow-black/60 outline-none"
          >
            <div className="flex flex-col sm:flex-row">
              {/* Presets */}
              <div className="flex flex-row flex-wrap gap-1 border-b border-white/8 p-3 sm:w-40 sm:flex-col sm:flex-nowrap sm:gap-0.5 sm:border-b-0 sm:border-r sm:p-4">
                <p className="mb-1 hidden w-full text-[10px] font-semibold uppercase tracking-wider text-zinc-500 sm:block">
                  Quick select
                </p>
                {PRESETS.map((preset) => {
                  const active = isSameRange(selectedRange, preset.getRange())
                  return (
                    <button
                      key={preset.label}
                      type="button"
                      onClick={() => applyPreset(preset.getRange())}
                      className={cn(
                        'rounded-lg px-3 py-1.5 text-left text-xs font-medium transition-colors',
                        active
                          ? 'bg-blue-600 text-white'
                          : 'text-zinc-400 hover:bg-white/8 hover:text-white',
                      )}
                    >
                      {preset.label}
                    </button>
                  )
                })}
              </div>

              {/* Calendar */}
              <div className="p-3">
                <DayPicker
                  mode="range"
                  numberOfMonths={2}
                  defaultMonth={pendingRange?.from ?? subYears(new Date(), 1)}
                  selected={pendingRange}
                  onSelect={handleDaySelect}
                  style={{
                    '--rdp-accent-color': '#3b82f6',
                    '--rdp-accent-background-color': 'rgba(59,130,246,0.18)',
                    '--rdp-range_middle-background-color': 'rgba(59,130,246,0.12)',
                    '--rdp-range_middle-color': '#e4e4e7',
                    '--rdp-range_start-color': '#ffffff',
                    '--rdp-range_end-color': '#ffffff',
                    '--rdp-today-color': '#3b82f6',
                    '--rdp-day-height': '36px',
                    '--rdp-day-width': '36px',
                    '--rdp-day_button-height': '34px',
                    '--rdp-day_button-width': '34px',
                    '--rdp-outside-opacity': '0.3',
                    '--rdp-weekday-opacity': '0.5',
                    color: '#e4e4e7',
                  } as React.CSSProperties}
                />
              </div>
            </div>
          </Popover.Content>
        </Popover.Portal>
      </Popover.Root>
    </fieldset>
  )
}
