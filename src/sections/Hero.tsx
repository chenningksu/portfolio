import { ButtonLink } from '../components/ButtonLink'
import type { SectionProps } from './sectionConfig'
import './Hero.css'

/**
 * Hero (FR-002): the page's only <h1> (the owner's name), professional title,
 * introduction and calls to action. Introduction on the left and headshot on
 * the right on wider screens; stacked on mobile.
 */
export function Hero({ id, content, visibleSectionIds }: SectionProps) {
  const { profile, links } = content
  if (!profile) return null

  const headingId = `${id}-title`
  const showAboutLink = visibleSectionIds.has('about')

  return (
    <section id={id} className="hero" aria-labelledby={headingId}>
      <div className="container hero__inner">
        <div className="hero__content">
          <h1 id={headingId} className="hero__name">
            {profile.name}
          </h1>
          <p className="hero__title">{profile.title}</p>
          <p className="hero__intro">{profile.introduction}</p>
          {(showAboutLink || links.length > 0) && (
            <ul className="hero__actions">
              {showAboutLink && (
                <li>
                  <ButtonLink href="#about">About me</ButtonLink>
                </li>
              )}
              {links.map((link) => (
                <li key={link.id}>
                  <ButtonLink href={link.href} variant="secondary" external>
                    {link.label}
                  </ButtonLink>
                </li>
              ))}
            </ul>
          )}
        </div>
        {profile.headshot && (
          <div className="hero__media">
            <img
              className="hero__photo"
              src={profile.headshot.src}
              alt={profile.headshot.alt}
              width={profile.headshot.width}
              height={profile.headshot.height}
              fetchPriority="high"
              decoding="async"
            />
          </div>
        )}
      </div>
    </section>
  )
}
