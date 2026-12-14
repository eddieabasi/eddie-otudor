import type { ReactNode } from 'react'

export function Section({
  id,
  index,
  title,
  children,
}: {
  id: string
  index: string
  title: string
  children: ReactNode
}) {
  const titleId = `${id}-title`

  return (
    <section className="section" id={id} aria-labelledby={titleId}>
      <div className="shell section-grid">
        <div className="section-kicker">
          <p className="index">{index}</p>
          <h2 id={titleId}>{title}</h2>
        </div>
        <div className="section-body">{children}</div>
      </div>
    </section>
  )
}
