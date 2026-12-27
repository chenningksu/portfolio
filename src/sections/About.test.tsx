import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { testContent } from '../test/fixtures'
import { About } from './About'

function renderAbout(content = testContent) {
  return render(<About id="about" title="About" content={content} visibleSectionIds={new Set(['about'])} />)
}

describe('About', () => {
  it('is a section with id "about" and a visible level-2 heading', () => {
    renderAbout()
    const region = screen.getByRole('region', { name: 'About' })
    expect(region).toHaveAttribute('id', 'about')
    expect(within(region).getByRole('heading', { level: 2, name: 'About' })).toBeInTheDocument()
  })

  it('renders every paragraph from content', () => {
    renderAbout()
    for (const paragraph of testContent.about?.paragraphs ?? []) {
      expect(screen.getByText(paragraph)).toBeInTheDocument()
    }
  })

  it('highlights education with a level-3 heading and its details', () => {
    renderAbout()
    const education = screen.getByRole('region', { name: 'Education' })
    expect(within(education).getByRole('heading', { level: 3 })).toBeInTheDocument()
    expect(within(education).getByText('Example University')).toBeInTheDocument()
    expect(within(education).getByText('Bachelor of Science in Testing')).toBeInTheDocument()
    expect(within(education).getByText('Expected graduation')).toBeInTheDocument()
    expect(within(education).getByText('Spring 2099')).toBeInTheDocument()
    expect(within(education).getByText('4.00')).toBeInTheDocument()
  })

  it('omits the education card when there are no entries', () => {
    renderAbout({ ...testContent, education: [] })
    expect(screen.queryByRole('region', { name: 'Education' })).not.toBeInTheDocument()
  })

  it('renders nothing without About content', () => {
    const { container } = renderAbout({ ...testContent, about: undefined })
    expect(container).toBeEmptyDOMElement()
  })
})
