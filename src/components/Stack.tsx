import { site, type SectionMeta } from '../data/site.ts'
import { Section } from './Section.tsx'

function GroupLabel({ label, note }: { label: string; note: string | null }) {
  return (
    <div className="stack-label">
      <h3>{label}</h3>
      {note ? <p className="group-note">{note}</p> : null}
    </div>
  )
}

export function Stack({ section }: { section: SectionMeta }) {
  const { training, research, practice } = site.stack

  return (
    <Section id={section.id} index={section.index} title={section.label}>
      <div className="stack">
        {training.items.length > 0 ? (
          <div className="stack-group">
            <GroupLabel label={training.label} note={training.note} />
            <ul className="chip-list" aria-label={training.label}>
              {training.items.map((item) => (
                <li key={item} className="chip">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ) : null}
        {research.items.length > 0 ? (
          <div className="stack-group">
            <GroupLabel label={research.label} note={research.note} />
            <ul className="interest-list">
              {research.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ) : null}
        {practice.items.length > 0 ? (
          <div className="stack-group">
            <GroupLabel label={practice.label} note={practice.note} />
            <ul className="tool-list">
              {practice.items.map((tool) => (
                <li key={tool.name} className="tool">
                  <p className="tool-name">
                    {tool.name}
                    {tool.detail ? (
                      <span className="tool-detail"> ({tool.detail})</span>
                    ) : null}
                  </p>
                  <p className="tool-use">{tool.use}</p>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>
    </Section>
  )
}
