import { Section } from '../components/Section'
import type { SectionProps } from './sectionConfig'
import './About.css'

/** About section (FR-003): background paragraphs plus an education highlight. */
export function About({ id, title, content }: SectionProps) {
  const { about, education } = content
  if (!about) return null

  const educationHeadingId = `${id}-education-title`

  return (
    <Section id={id} title={title}>
      <div className="about">
        <div className="about__body">
          {about.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        {education.length > 0 && (
          <section className="about__card" aria-labelledby={educationHeadingId}>
            <h3 id={educationHeadingId}>Education</h3>
            <ul className="about__education">
              {education.map((entry) => (
                <li key={`${entry.institution}-${entry.degree}`} className="about__education-entry">
                  <p className="about__institution">{entry.institution}</p>
                  <p>{entry.degree}</p>
                  {entry.details.length > 0 && (
                    <dl className="about__details">
                      {entry.details.map((detail) => (
                        <div key={detail.label} className="about__detail">
                          <dt>{detail.label}</dt>
                          <dd>{detail.value}</dd>
                        </div>
                      ))}
                    </dl>
                  )}
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </Section>
  )
}
