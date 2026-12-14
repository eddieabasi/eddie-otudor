import type { SiteLink } from '../data/site.ts'

export function LinkList({
  links,
  className,
}: {
  links: readonly SiteLink[]
  className?: string
}) {
  const classes = className ? `link-list ${className}` : 'link-list'

  return (
    <ul className={classes}>
      {links.map((link) => (
        <li key={link.href}>
          <a
            href={link.href}
            {...(link.external
              ? { target: '_blank', rel: 'noopener noreferrer' }
              : {})}
          >
            {link.display}
          </a>
        </li>
      ))}
    </ul>
  )
}
