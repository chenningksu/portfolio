import { Section } from '../components/Section'
import type { ExperienceEntry } from '../types/content'
import type { SectionProps } from './sectionConfig'
import './Experience.css'

/** "2017 – 2021", "2021" (same year) or "2021 – Present" (no end year). */
function Period({ startYear, endYear }: Pick<ExperienceEntry, 'startYear' | 'endYear'>) {
  if (endYear === startYear) return <time dateTime={String(startYear)}>{startYear}</time>
  return (
    <>
      <time dateTime={String(startYear)}>{startYear}</time>
      {' – '}
      {endYear === undefined ? 'Present' : <time dateTime={String(endYear)}>{endYear}</time>}
    </>
  )
}

/**
 * Professional experience as a vertical timeline, most recent first (FR-007).
 * An ordered list conveys the sequence; each role is an <h3> under the
 * section's <h2>. The line and markers are decorative CSS only.
 */
export function Experience({ id, title, content }: SectionProps) {
  const { experience } = content
  if (experience.length === 0) return null

  return (
    <Section id={id} title={title}>
      <ol className="timeline">
        {experience.map((entry, index) => (
          <li key={entry.id} className={`timeline__item${index === 0 ? ' timeline__item--latest' : ''}`}>
            <div className="timeline__card">
              <div className="timeline__header">
                <div className="timeline__position">
                  <h3 className="timeline__role">{entry.role}</h3>
                  <p className="timeline__organization">{entry.organization}</p>
                </div>
                <p className="timeline__period">
                  <Period startYear={entry.startYear} endYear={entry.endYear} />
                </p>
              </div>
              {entry.highlights.length > 0 && (
                <ul className="timeline__highlights">
                  {entry.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
              )}
            </div>
          </li>
        ))}
      </ol>
    </Section>
  )
}
