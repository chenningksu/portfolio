import type { ReactNode } from 'react'
import { ExternalLink } from './ExternalLink'
import './ButtonLink.css'

interface ButtonLinkProps {
  readonly href: string
  readonly variant?: 'primary' | 'secondary'
  /** Opens another site in a new tab (see ExternalLink). */
  readonly external?: boolean
  readonly children: ReactNode
}

/** A call-to-action link styled as a button. Navigation stays a native <a> (NFR-006). */
export function ButtonLink({ href, variant = 'primary', external = false, children }: ButtonLinkProps) {
  const className = `button button--${variant}`
  return external ? (
    <ExternalLink href={href} className={className}>
      {children}
    </ExternalLink>
  ) : (
    <a href={href} className={className}>
      {children}
    </a>
  )
}
