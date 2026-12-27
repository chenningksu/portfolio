import type { ReactNode } from 'react'
import './ExternalLink.css'

interface ExternalLinkProps {
  readonly href: string
  readonly className?: string
  readonly children: ReactNode
}

/**
 * Link to another site. Opens in a new tab with rel="noopener noreferrer"
 * (NFR-012) and says so visually (icon) and to assistive technology (FR-006).
 */
export function ExternalLink({ href, className, children }: ExternalLinkProps) {
  return (
    <a href={href} className={className} target="_blank" rel="noopener noreferrer">
      {children}
      <svg className="external-link__icon" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
        <path
          d="M6 3h7v7M13 3 4 12"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      {/* Leading comma, not a space: accessible-name computation may trim leading whitespace. */}
      <span className="visually-hidden">, opens in a new tab</span>
    </a>
  )
}
