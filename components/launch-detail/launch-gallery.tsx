'use client'

import 'photoswipe/dist/photoswipe.css'

import Image from 'next/image'
import { Gallery, Item } from 'react-photoswipe-gallery'
import type { LaunchFlickr } from '@/types'

interface LaunchGalleryProps {
  flickr: LaunchFlickr
  missionName: string
}

export function LaunchGallery({ flickr, missionName }: LaunchGalleryProps) {
  const hasOriginals = flickr.original.length > 0
  const originals = hasOriginals ? flickr.original : flickr.small
  const thumbnails = flickr.small.length > 0 ? flickr.small : flickr.original
  const [itemW, itemH] = hasOriginals ? [4288, 2848] : [800, 534]

  if (originals.length === 0) return null

  return (
    <div>
      <h2 className="mb-3 text-xs font-semibold uppercase tracking-wider text-zinc-500">
        Gallery ({originals.length} photos)
      </h2>

      <Gallery>
        <div
          className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4"
          role="list"
          aria-label={`${missionName} image gallery`}
        >
          {originals.map((src, i) => {
            const thumb = thumbnails[i] ?? src
            return (
              <Item
                key={src}
                original={src}
                thumbnail={thumb}
                width={itemW}
                height={itemH}
                alt={`${missionName} launch photo ${i + 1}`}
              >
                {({ ref, open }) => (
                  <button
                    ref={ref as React.Ref<HTMLButtonElement>}
                    type="button"
                    role="listitem"
                    onClick={open}
                    aria-label={`Open photo ${i + 1} of ${originals.length}`}
                    className="group relative aspect-video w-full overflow-hidden rounded-lg bg-white/6 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-500"
                  >
                    <Image
                      src={thumb}
                      alt={`${missionName} launch photo ${i + 1}`}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                      sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, 25vw"
                    />
                  </button>
                )}
              </Item>
            )
          })}
        </div>
      </Gallery>
    </div>
  )
}
