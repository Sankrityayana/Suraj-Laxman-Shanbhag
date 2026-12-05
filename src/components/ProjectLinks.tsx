import type { ProjectLink } from '../content'
import { ICONS, LINK_LABELS } from './icons'

/**
 * A row of icon links for a project. Icons rather than buttons: the label is
 * carried by the tooltip and the aria-label, so screen readers and hover both
 * get the name without the visual weight of a button.
 */
export function ProjectLinks({ links }: { links?: ProjectLink[] }) {
  if (!links || links.length === 0) return null

  return (
    <nav className="links" aria-label="Project links">
      {links.map((link) => {
        const Icon = ICONS[link.type]
        const label = link.label ?? LINK_LABELS[link.type]
        return (
          <a
            key={link.href}
            href={link.href}
            target="_blank"
            rel="noreferrer"
            className="links__item"
            aria-label={label}
            title={label}
          >
            <Icon />
          </a>
        )
      })}
    </nav>
  )
}
