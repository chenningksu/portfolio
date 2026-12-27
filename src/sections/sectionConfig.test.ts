import { describe, expect, it } from 'vitest'
import { testContent } from '../test/fixtures'
import { getNavItems, getVisibleSections, sectionDefinitions } from './sectionConfig'

describe('sectionConfig', () => {
  it('has unique section ids', () => {
    const ids = sectionDefinitions.map((section) => section.id)
    expect(new Set(ids).size).toBe(ids.length)
  })

  it('shows hero, About and Experience in order, with nav links for About and Experience', () => {
    expect(getVisibleSections(testContent).map((section) => section.id)).toEqual(['hero', 'about', 'experience'])
    expect(getNavItems(testContent)).toEqual([
      { id: 'about', label: 'About' },
      { id: 'experience', label: 'Experience' },
    ])
  })

  it('hides a section and its nav link when it has no content', () => {
    const withoutAbout = { ...testContent, about: undefined }
    expect(getVisibleSections(withoutAbout).map((section) => section.id)).toEqual(['hero', 'experience'])
    expect(getNavItems(withoutAbout)).toEqual([{ id: 'experience', label: 'Experience' }])

    const withoutExperience = { ...testContent, experience: [] }
    expect(getVisibleSections(withoutExperience).map((section) => section.id)).toEqual(['hero', 'about'])
    expect(getNavItems(withoutExperience)).toEqual([{ id: 'about', label: 'About' }])
  })

  it('renders no sections when no content is approved', () => {
    const content = { ...testContent, profile: undefined, about: undefined, experience: [] }
    expect(getVisibleSections(content)).toEqual([])
    expect(getNavItems(content)).toEqual([])
  })
})
