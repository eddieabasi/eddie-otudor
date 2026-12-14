import { site, type SectionMeta } from '../data/site.ts'
import { Section } from './Section.tsx'
import { WriteupChip } from './WriteupChip.tsx'

function repoName(url: string): string {
  try {
    const parts = new URL(url).pathname.split('/').filter(Boolean)
    if (parts.length >= 2) return parts[1]
  } catch {
    return url
  }
  return url
}

export function Work({ section }: { section: SectionMeta }) {
  return (
    <Section id={section.id} index={section.index} title={section.label}>
      {site.work.length === 0 ? (
        <p className="empty">Nothing listed yet.</p>
      ) : (
        <div className="work-grid">
          {site.work.map((item, index) => (
            <article key={item.title} className="card">
              <div className="card-kicker">
                {item.placeholder ? (
                  <p className="placeholder-label">Placeholder</p>
                ) : null}
                <p className="index">{String(index + 1).padStart(2, '0')}</p>
              </div>
              <h3>{item.title}</h3>
              <p className="summary">{item.summary}</p>
              {item.tags.length > 0 ? (
                <ul className="chip-list" aria-label="Technologies">
                  {item.tags.map((tag) => (
                    <li key={tag} className="chip">
                      {tag}
                    </li>
                  ))}
                </ul>
              ) : null}
              <div className="card-footer">
                <a
                  className="repo-link"
                  href={item.github}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="sr-only">GitHub repository </span>
                  {repoName(item.github)}
                </a>
                <WriteupChip writeup={item.writeup} />
              </div>
            </article>
          ))}
        </div>
      )}
    </Section>
  )
}
