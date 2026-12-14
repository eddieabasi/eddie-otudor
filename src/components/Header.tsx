import { site } from '../data/site.ts'

export function Header() {
  return (
    <header className="site-header">
      <div className="shell header-bar">
        <a className="brand" href="#top">
          {site.name}
        </a>
        <nav className="nav" aria-label="Sections">
          {site.nav.map((item) => (
            <a key={item.id} href={`#${item.id}`}>
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}
