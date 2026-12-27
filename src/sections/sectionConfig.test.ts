import { describe, expect, it } from 'vitest'
import { testContent } from '../test/fixtures'
import { getNavItems, getVisibleSections, sectionDefinitions } from './sectionConfig'

describe('sectionConfig', () => {
  it('has unique section ids', () => {
    const ids = sectionDefinitions.map((section) => section.id)
    expect(new Set(ids).size).toBe(ids.length)
  })

  it('shows the hero and About sections, with an About nav link, when content exists', () => {
    expect(getVisibleSections(testContent).map((section) => section.id)).toEqual(['hero', 'about'])
    expect(getNavItems(testContent)).toEqual([{ id: 'about', label: 'About' }])
  })

  it('hides a section and its nav link when it has no content', () => {
    const content = { ...testContent, about: undefined }
    expect(getVisibleSections(content).map((section) => section.id)).toEqual(['hero'])
    expect(getNavItems(content)).toEqual([])
  })

  it('renders no sections when no profile content is approved', () => {
    const content = { ...testContent, profile: undefined, about: undefined }
    expect(getVisibleSections(content)).toEqual([])
    expect(getNavItems(content)).toEqual([])
  })
})
