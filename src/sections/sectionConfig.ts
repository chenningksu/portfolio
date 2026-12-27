import type { ComponentType } from 'react'
import type { NavItem } from '../layout/Header'
import type { PortfolioContent } from '../types/content'
import { About } from './About'
import { Experience } from './Experience'
import { Hero } from './Hero'

/** Props every section component receives. */
export interface SectionProps {
  readonly id: string
  readonly title: string
  readonly content: PortfolioContent
  /** Ids of the sections actually rendered, so calls to action never point to a missing section. */
  readonly visibleSectionIds: ReadonlySet<string>
}

export interface SectionDefinition {
  readonly id: string
  readonly title: string
  /** Shown in the primary navigation when set. */
  readonly navLabel?: string
  readonly component: ComponentType<SectionProps>
  /** A section without approved content is not rendered and has no nav link (FR-013). */
  readonly isVisible: (content: PortfolioContent) => boolean
}

/** Single source for section order and navigation links (ARCHITECTURE §2). */
export const sectionDefinitions: readonly SectionDefinition[] = [
  {
    id: 'hero',
    title: 'Introduction',
    component: Hero,
    isVisible: (content) => content.profile !== undefined,
  },
  {
    id: 'about',
    title: 'About',
    navLabel: 'About',
    component: About,
    isVisible: (content) => content.about !== undefined,
  },
  {
    id: 'experience',
    title: 'Experience',
    navLabel: 'Experience',
    component: Experience,
    isVisible: (content) => content.experience.length > 0,
  },
]

export function getVisibleSections(content: PortfolioContent): readonly SectionDefinition[] {
  return sectionDefinitions.filter((section) => section.isVisible(content))
}

export function getNavItems(content: PortfolioContent): readonly NavItem[] {
  return getVisibleSections(content).flatMap((section) =>
    section.navLabel ? [{ id: section.id, label: section.navLabel }] : [],
  )
}
