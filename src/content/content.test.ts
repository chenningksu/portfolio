import { describe, expect, it, vi } from 'vitest'
import type { SiteContent } from '../types/content'
import { designPreview } from './placeholders/designPreview'
import { placeholderSite } from './placeholders/site'
import { productionSite } from './site'

const PLACEHOLDER_MARKER = '[PLACEHOLDER]'

/** All string values of a content entry, for searching. */
function textValues(entry: SiteContent): string[] {
  return Object.values(entry).filter((value): value is string => typeof value === 'string')
}

describe('production content', () => {
  it('is marked approved', () => {
    expect(productionSite.approved).toBe(true)
  })

  it('contains no placeholder marker', () => {
    for (const text of textValues(productionSite)) {
      expect(text).not.toContain(PLACEHOLDER_MARKER)
    }
  })

  it('contains no development placeholder text', () => {
    const productionText = textValues(productionSite)
    for (const placeholderText of textValues(placeholderSite)) {
      expect(productionText).not.toContain(placeholderText)
    }
  })
})

describe('placeholder content', () => {
  it('is marked unapproved and carries the placeholder marker', () => {
    expect(placeholderSite.approved).toBe(false)
    expect(textValues(placeholderSite).some((text) => text.includes(PLACEHOLDER_MARKER))).toBe(true)
  })

  it('design preview text is marked unapproved and carries the placeholder marker', () => {
    expect(designPreview.approved).toBe(false)
    expect(designPreview.intro).toContain(PLACEHOLDER_MARKER)
  })
})

describe('content selection', () => {
  it('selects placeholder content in development mode', async () => {
    vi.resetModules()
    vi.stubEnv('DEV', true)
    const { site } = await import('./index')
    expect(site).toEqual(placeholderSite)
  })

  it('selects production content when not in development mode', async () => {
    vi.resetModules()
    vi.stubEnv('DEV', false)
    const { site } = await import('./index')
    expect(site).toEqual(productionSite)
  })
})
