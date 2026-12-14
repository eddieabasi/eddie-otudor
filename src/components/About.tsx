import { site, type SectionMeta } from '../data/site.ts'
import { Section } from './Section.tsx'

export function About({ section }: { section: SectionMeta }) {
  return (
    <Section id={section.id} index={section.index} title={section.label}>
      <div className="prose">
        {site.about.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
      {site.about.focus.length > 0 ? (
        <div className="focus">
          <h3 className="focus-label">{site.about.focusLabel}</h3>
          <ul className="focus-list">
            {site.about.focus.map((item) => (
              <li key={item}>
                <span aria-hidden="true">—</span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </Section>
  )
}
