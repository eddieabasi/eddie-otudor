import { site } from '../data/site.ts'
import { LinkList } from './LinkList.tsx'

export function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="intro-title">
      <div className="shell">
        <div className="hero-copy">
          <p className="role">{site.title}</p>
          <h1 id="intro-title">{site.name}</h1>
          <p className="tagline">{site.tagline}</p>
          <LinkList links={site.links} />
        </div>
      </div>
    </section>
  )
}
