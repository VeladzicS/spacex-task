import { Play, FileText, BookOpen, ExternalLink } from 'lucide-react'
import type { LaunchLinks as LaunchLinksType } from '@/types'

interface LaunchLinksProps {
  links: LaunchLinksType
}

interface LinkButtonProps {
  href: string
  icon: React.ReactNode
  label: string
}

function LinkButton({ href, icon, label }: LinkButtonProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/6 px-4 py-2.5 text-sm font-medium text-zinc-300 transition-colors hover:border-white/20 hover:bg-white/10 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
    >
      {icon}
      {label}
      <ExternalLink size={12} className="ml-auto text-zinc-600" aria-hidden="true" />
    </a>
  )
}

export function LaunchLinks({ links }: LaunchLinksProps) {
  const hasLinks = links.webcast || links.article || links.wikipedia

  if (!hasLinks) return null

  return (
    <div>
      <h2 className="mb-3 text-xs font-semibold uppercase tracking-wider text-zinc-500">
        Links
      </h2>
      <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap">
        {links.webcast && (
          <LinkButton
            href={links.webcast}
            icon={<Play size={15} className="text-red-400" aria-hidden="true" />}
            label="Watch webcast"
          />
        )}
        {links.article && (
          <LinkButton
            href={links.article}
            icon={<FileText size={15} className="text-blue-400" aria-hidden="true" />}
            label="Read article"
          />
        )}
        {links.wikipedia && (
          <LinkButton
            href={links.wikipedia}
            icon={<BookOpen size={15} className="text-emerald-400" aria-hidden="true" />}
            label="Wikipedia"
          />
        )}
      </div>
    </div>
  )
}
