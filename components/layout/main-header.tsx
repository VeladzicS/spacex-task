'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Rocket, Star } from 'lucide-react'
import { NAV_LINKS, SITE_NAME } from '@/config/site'
import { cn } from '@/utils/cn'
import { useFavoritesCount } from '@/facades/use-favorites-facade'

export default function MainHeader() {
  const pathname = usePathname()
  const favCount = useFavoritesCount()

  return (
    <header className="fixed top-0 left-0 z-50 w-full border-b border-white/10 bg-zinc-950/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-2 text-white transition-opacity hover:opacity-80"
          aria-label={`${SITE_NAME} home`}
        >
          <Rocket size={22} className="text-blue-400" aria-hidden="true" />
          <span className="text-base font-bold tracking-tight sm:text-lg">
            {SITE_NAME}
          </span>
        </Link>

        {/* Nav */}
        <nav aria-label="Main navigation">
          <ul className="flex items-center gap-1 sm:gap-2" role="list">
            {NAV_LINKS.map((link) => {
              const isActive =
                pathname === link.href || pathname.startsWith(link.href + '/')
              const isFavorites = link.href === '/favorites'

              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={cn(
                      'flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium transition-colors',
                      isActive
                        ? 'bg-blue-600 text-white'
                        : 'text-zinc-400 hover:bg-white/10 hover:text-white',
                    )}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    {isFavorites && (
                      <Star size={15} aria-hidden="true" />
                    )}
                    {link.label}
                    {isFavorites && favCount > 0 && (
                      <span
                        className="flex h-4.5 min-w-4.5 items-center justify-center rounded-full bg-blue-500 px-1 text-[10px] font-bold text-white"
                        aria-label={`${favCount} saved`}
                      >
                        {favCount}
                      </span>
                    )}
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>
      </div>
    </header>
  )
}
