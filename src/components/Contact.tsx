import { site, type SectionMeta } from '../data/site.ts'
import { Section } from './Section.tsx'

export function Contact({ section }: { section: SectionMeta }) {
  const actions = site.links.filter(
    (link) => link.kind === 'email' || link.kind === 'phone',
  )

  return (
    <Section id={section.id} index={section.index} title={section.label}>
      <p className="contact-note">{site.contact.note}</p>
      <ul className="contact-actions">
        {actions.map((link) => (
          <li key={link.href}>
            <a href={link.href}>{link.display}</a>
          </li>
        ))}
      </ul>
    </Section>
  )
}
