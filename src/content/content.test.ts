import { describe, expect, it, vi } from 'vitest'
import type { ContentEntry, SiteContent } from '../types/content'
import { about } from './about'
import { education } from './education'
import { experience } from './experience'
import { links } from './links'
import { placeholderSite } from './placeholders/site'
import { productionContent } from './production'
import { profile } from './profile'
import { productionSite } from './site'

const PLACEHOLDER_MARKER = '[PLACEHOLDER]'

/** Every string anywhere in a value, for searching. */
function allStrings(value: unknown): string[] {
  if (typeof value === 'string') return [value]
  if (Array.isArray(value)) return value.flatMap(allStrings)
  if (value && typeof value === 'object') return Object.values(value).flatMap(allStrings)
  return []
}

function textValues(entry: SiteContent): string[] {
  return Object.values(entry).filter((value): value is string => typeof value === 'string')
}

const productionEntries: readonly ContentEntry[] = [
  productionSite,
  profile,
  about,
  ...experience,
  ...education,
  ...links,
]

describe('production content', () => {
  it('marks every entry approved', () => {
    for (const entry of productionEntries) {
      expect(entry.approved).toBe(true)
    }
  })

  it('contains no placeholder marker or placeholder text', () => {
    const productionText = allStrings(productionContent)
    for (const text of productionText) expect(text).not.toContain(PLACEHOLDER_MARKER)
    for (const placeholderText of textValues(placeholderSite)) {
      expect(productionText).not.toContain(placeholderText)
    }
  })

  it('uses HTTPS for every profile link', () => {
    for (const link of links) {
      expect(new URL(link.href).protocol).toBe('https:')
    }
  })

  it('keeps the hero introduction within about 60 words (FR-002)', () => {
    expect(profile.introduction.split(/\s+/).length).toBeLessThanOrEqual(60)
  })

  it('lists experience most recent first (FR-007 AC3)', () => {
    const sortKey = (entry: (typeof experience)[number]) => [entry.endYear ?? Infinity, entry.startYear]
    for (let i = 1; i < experience.length; i++) {
      const [prevEnd, prevStart] = sortKey(experience[i - 1])
      const [end, start] = sortKey(experience[i])
      expect(prevEnd > end || (prevEnd === end && prevStart >= start)).toBe(true)
    }
  })

  it('gives every experience entry a unique id, organization, valid years and at least one highlight', () => {
    expect(new Set(experience.map((entry) => entry.id)).size).toBe(experience.length)
    for (const entry of experience) {
      expect(entry.organization.trim()).not.toBe('')
      expect(entry.endYear === undefined || entry.endYear >= entry.startYear).toBe(true)
      expect(entry.highlights.length).toBeGreaterThan(0)
    }
  })

  it('gives the headshot alt text and intrinsic dimensions', () => {
    expect(profile.headshot?.alt).toBeTruthy()
    expect(profile.headshot?.width).toBeGreaterThan(0)
    expect(profile.headshot?.height).toBeGreaterThan(0)
  })
})

describe('placeholder content', () => {
  it('is marked unapproved and carries the placeholder marker', () => {
    expect(placeholderSite.approved).toBe(false)
    expect(textValues(placeholderSite).some((text) => text.includes(PLACEHOLDER_MARKER))).toBe(true)
  })
})

describe('content selection', () => {
  it('adds development placeholders to approved content in development mode', async () => {
    vi.resetModules()
    vi.stubEnv('DEV', true)
    const { content } = await import('./index')
    expect(content.site).toEqual(placeholderSite)
    expect(content.profile).toEqual(profile)
    expect(content.about).toEqual(about)
    expect(content.experience).toEqual(experience)
    expect(content.education).toEqual(education)
    expect(content.links).toEqual(links)
  })

  it('selects only approved content when not in development mode', async () => {
    vi.resetModules()
    vi.stubEnv('DEV', false)
    const { content } = await import('./index')
    expect(content).toEqual(productionContent)
    expect(allStrings(content).some((text) => text.includes(PLACEHOLDER_MARKER))).toBe(false)
  })
})
