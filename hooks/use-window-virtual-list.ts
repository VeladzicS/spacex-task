'use client'

import { useCallback, useEffect, useState } from 'react'
import { useWindowVirtualizer } from '@tanstack/react-virtual'

interface UseWindowVirtualListOptions {
  count: number
  rowHeight: number
  overscan?: number
  onEndReached?: () => void
}

export function useWindowVirtualList({
  count,
  rowHeight,
  overscan = 8,
  onEndReached,
}: UseWindowVirtualListOptions) {
  const [listOffset, setListOffset] = useState(0)
  const listRef = useCallback((node: HTMLDivElement | null) => {
    if (node !== null) setListOffset(node.offsetTop)
  }, [])

  const virtualizer = useWindowVirtualizer({
    count,
    estimateSize: () => rowHeight,
    overscan,
    scrollMargin: listOffset,
  })

  const virtualItems = virtualizer.getVirtualItems()

  useEffect(() => {
    if (!onEndReached) return
    const last = virtualItems[virtualItems.length - 1]
    if (last && last.index >= count - 1) {
      onEndReached()
    }
  }, [virtualItems, count, onEndReached])

  return {
    listRef,
    virtualItems,
    totalSize: virtualizer.getTotalSize(),
    listOffset,
  }
}
