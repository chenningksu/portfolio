import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { testContent } from '../test/fixtures'
import { Hero } from './Hero'

function renderHero(visibleSectionIds: readonly string[] = ['hero', 'about'], content = testContent) {
  return render(
    <Hero id="hero" title="Introduction" content={content} visibleSectionIds={new Set(visibleSectionIds)} />,
  )
}

describe('Hero', () => {
  it('shows the name as the only level-1 heading', () => {
    renderHero()
    const headings = screen.getAllByRole('heading', { level: 1 })
    expect(headings).toHaveLength(1)
    expect(headings[0]).toHaveTextContent('Alex Example')
  })

  it('is a region labelled by the name', () => {
    renderHero()
    expect(screen.getByRole('region', { name: 'Alex Example' })).toHaveAttribute('id', 'hero')
  })

  it('shows the professional title and introduction', () => {
    renderHero()
    expect(screen.getByText('Fictional Test Engineer')).toBeInTheDocument()
    expect(screen.getByText(testContent.profile?.introduction ?? '')).toBeInTheDocument()
  })

  it('shows the headshot with alt text and intrinsic dimensions', () => {
    renderHero()
    const photo = screen.getByRole('img', { name: 'Portrait of Alex Example' })
    expect(photo).toHaveAttribute('width', '400')
    expect(photo).toHaveAttribute('height', '400')
  })

  it('links to the About section when it is rendered', () => {
    renderHero()
    expect(screen.getByRole('link', { name: 'About me' })).toHaveAttribute('href', '#about')
  })

  it('omits the About call to action when the section is not rendered', () => {
    renderHero(['hero'])
    expect(screen.queryByRole('link', { name: 'About me' })).not.toBeInTheDocument()
  })

  it('renders profile links as external links that announce a new tab', () => {
    renderHero()
    const region = screen.getByRole('region', { name: 'Alex Example' })
    for (const link of testContent.links) {
      const anchor = within(region).getByRole('link', { name: `${link.label}, opens in a new tab` })
      expect(anchor).toHaveAttribute('href', link.href)
      expect(anchor).toHaveAttribute('target', '_blank')
      expect(anchor).toHaveAttribute('rel', 'noopener noreferrer')
    }
  })

  it('renders nothing without a profile', () => {
    const { container } = renderHero(['hero'], { ...testContent, profile: undefined })
    expect(container).toBeEmptyDOMElement()
  })
})
