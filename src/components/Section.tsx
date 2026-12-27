import type { ReactNode } from 'react'
import './Section.css'

interface SectionProps {
  readonly id: string
  readonly title: string
  readonly children: ReactNode
}

/**
 * Page section with an anchor id and a visible <h2>, so every section has
 * the same heading structure (NFR-006) and a target for navigation (FR-013).
 */
export function Section({ id, title, children }: SectionProps) {
  const headingId = `${id}-title`
  return (
    <section id={id} className="section page-section" aria-labelledby={headingId}>
      <div className="container page-section__inner">
        <h2 id={headingId}>{title}</h2>
        {children}
      </div>
    </section>
  )
}
