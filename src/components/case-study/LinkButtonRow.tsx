import type { ProjectLink, ProjectLinkKind } from '../../data/projects.types'
import { cn } from '../../lib/cn'
import { Button } from '../ui/Button'

const LINK_LABELS: Record<ProjectLinkKind, string> = {
  figma: 'View Figma',
  prototype: 'View Prototype',
  pdf: 'View PDF',
  github: 'GitHub',
  live: 'Live Site',
  behance: 'View Behance',
}

interface LinkButtonRowProps {
  links: ProjectLink[]
  /** 'onDark' renders every link as a solid white pill — for sitting inside
   *  the filled blush meta card, matching the reference's "View Figma"
   *  button. */
  tone?: 'onLight' | 'stacked'
}

/** Renders one button per link the project actually has — nothing more.
 * A bare "#" is a held-back project's not-ready-yet placeholder (see
 * Wayfind in data/projects.ts), not a real destination — skipped so a
 * button never sits there looking clickable while going nowhere. */
export function LinkButtonRow({ links, tone = 'onLight' }: LinkButtonRowProps) {
  const realLinks = links.filter((link) => link.url !== '#')
  if (realLinks.length === 0) return null

  return (
    <div className={tone === 'stacked' ? 'flex flex-col gap-2.5' : 'flex flex-wrap gap-3'}>
      {realLinks.map((link, index) => (
        <Button
          key={link.kind}
          href={link.url}
          target="_blank"
          variant={index === 0 ? 'primary' : 'ghost'}
          className={cn(
            index === 0
              ? 'border-transparent bg-rose-ink text-white hover:bg-rose-ink-hover'
              : 'border-rose-ink/40 text-rose-ink hover:border-rose-ink',
            tone === 'stacked' && 'w-full',
          )}
        >
          {link.label ?? LINK_LABELS[link.kind]}
        </Button>
      ))}
    </div>
  )
}
