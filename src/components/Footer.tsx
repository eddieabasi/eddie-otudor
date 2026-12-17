import { site } from '../data/site.ts'
import { LinkList } from './LinkList.tsx'

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell footer-grid">
        <div>
          <p className="footer-name">{site.name}</p>
          <p className="footer-role">{site.title}</p>
          <p className="footer-crosslink">
            <a href={site.architectUrl} target="_blank" rel="noreferrer">
              {site.architectLabel}
            </a>
          </p>
        </div>
        <LinkList links={site.links} className="footer-links" />
      </div>
    </footer>
  )
}
