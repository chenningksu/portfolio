import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { testContent } from '../test/fixtures'
import { Experience } from './Experience'

function renderExperience(content = testContent) {
  return render(
    <Experience id="experience" title="Experience" content={content} visibleSectionIds={new Set(['experience'])} />,
  )
}

describe('Experience', () => {
  it('is a section with id "experience" and a visible level-2 heading', () => {
    renderExperience()
    const region = screen.getByRole('region', { name: 'Experience' })
    expect(region).toHaveAttribute('id', 'experience')
    expect(within(region).getByRole('heading', { level: 2, name: 'Experience' })).toBeInTheDocument()
  })

  it('renders roles as an ordered list of level-3 headings in content order', () => {
    renderExperience()
    const region = screen.getByRole('region', { name: 'Experience' })
    const timeline = within(region).getAllByRole('list')[0]
    expect(timeline.tagName).toBe('OL')
    expect(within(region).getAllByRole('heading', { level: 3 }).map((heading) => heading.textContent)).toEqual([
      'Fictional Current Role',
      'Fictional Single-Year Role',
      'Fictional Earlier Role',
    ])
  })

  it('shows the organization description directly beneath each job title (FR-007 AC2)', () => {
    renderExperience()
    for (const entry of testContent.experience) {
      const heading = screen.getByRole('heading', { level: 3, name: entry.role })
      const organization = heading.nextElementSibling
      expect(organization?.tagName).toBe('P')
      expect(organization).toHaveTextContent(entry.organization)
    }
  })

  it('shows "Present" for a current role, a single year, and a year range', () => {
    const { container } = renderExperience()
    const periods = Array.from(container.querySelectorAll('.timeline__period')).map((p) => p.textContent)
    expect(periods).toEqual(['2090 – Present', '2089', '2080 – 2089'])
  })

  it('marks years up with machine-readable <time> elements', () => {
    const { container } = renderExperience()
    const times = Array.from(container.querySelectorAll('time')).map((time) => time.getAttribute('datetime'))
    expect(times).toEqual(['2090', '2089', '2080', '2089'])
  })

  it('renders every highlight, and no empty highlight list', () => {
    renderExperience()
    for (const entry of testContent.experience) {
      for (const highlight of entry.highlights) {
        expect(screen.getByText(highlight)).toBeInTheDocument()
      }
    }
    const earlier = screen.getByRole('heading', { level: 3, name: 'Fictional Earlier Role' }).closest('li')
    expect(earlier?.querySelector('ul')).toBeNull()
  })

  it('renders nothing without experience entries', () => {
    const { container } = renderExperience({ ...testContent, experience: [] })
    expect(container).toBeEmptyDOMElement()
  })
})
