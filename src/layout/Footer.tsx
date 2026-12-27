import { ExternalLink } from '../components/ExternalLink'
import type { ProfileLink } from '../types/content'
import './Footer.css'

interface FooterProps {
  readonly ownerName: string
  readonly links: readonly ProfileLink[]
}

/** Copyright notice and the approved profile links (FR-012). */
export function Footer({ ownerName, links }: FooterProps) {
  const year = new Date().getFullYear()
  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <p className="site-footer__copyright">
          © {year} {ownerName}
        </p>
        {links.length > 0 && (
          <ul className="site-footer__links">
            {links.map((link) => (
              <li key={link.id}>
                <ExternalLink href={link.href} className="site-footer__link">
                  {link.label}
                </ExternalLink>
              </li>
            ))}
          </ul>
        )}
      </div>
    </footer>
  )
}
