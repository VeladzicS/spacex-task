'use client'

import { useCallback, useState } from 'react'
import type { Launch } from '@/types'

export interface CompareFacadeReturn {
  selected: Launch[]
  isSelected: (id: string) => boolean
  toggle: (launch: Launch) => void
  clear: () => void
  canAdd: boolean
  compareUrl: string | null
}

export function useCompareFacade(): CompareFacadeReturn {
  const [selected, setSelected] = useState<Launch[]>([])

  const isSelected = useCallback(
    (id: string) => selected.some((l) => l.id === id),
    [selected],
  )

  const toggle = useCallback((launch: Launch) => {
    setSelected((prev) => {
      if (prev.some((l) => l.id === launch.id)) {
        return prev.filter((l) => l.id !== launch.id)
      }
      if (prev.length >= 2) return prev
      return [...prev, launch]
    })
  }, [])

  const clear = useCallback(() => setSelected([]), [])

  const compareUrl =
    selected.length === 2
      ? `/compare?a=${selected[0].id}&b=${selected[1].id}`
      : null

  return {
    selected,
    isSelected,
    toggle,
    clear,
    canAdd: selected.length < 2,
    compareUrl,
  }
}
