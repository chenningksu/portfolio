import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import App from './App'
import { about } from './content/about'
import { education } from './content/education'
import { experience } from './content/experience'
import { links } from './content/links'
import { placeholderSite } from './content/placeholders/site'
import { profile } from './content/profile'
import { productionSite } from './content/site'
import type { PortfolioContent } from './types/content'

/** Renders App with import.meta.env.DEV set to false, as in a production build. */
async function renderProductionApp() {
  vi.resetModules()
  vi.stubEnv('DEV', false)
  const { default: ProductionApp } = await import('./App')
  return render(<ProductionApp />)
}

/** Vitest runs with import.meta.env.DEV === true. */
describe('App in development', () => {
  it('has header, primary navigation, main and footer landmarks', () => {
    render(<App />)
    expect(screen.getByRole('banner')).toBeInTheDocument()
    expect(screen.getByRole('navigation', { name: 'Primary' })).toBeInTheDocument()
    expect(screen.getByRole('main')).toBeInTheDocument()
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()
  })

  it('makes the skip link the first focusable element, targeting a focusable main', async () => {
    const user = userEvent.setup()
    render(<App />)
    await user.tab()
    const skipLink = screen.getByRole('link', { name: 'Skip to main content' })
    expect(skipLink).toHaveFocus()
    expect(skipLink).toHaveAttribute('href', '#main')
    const main = screen.getByRole('main')
    expect(main).toHaveAttribute('id', 'main')
    expect(main).toHaveAttribute('tabindex', '-1')
  })

  it('has exactly one level-1 heading, holding the owner name', () => {
    render(<App />)
    const headings = screen.getAllByRole('heading', { level: 1 })
    expect(headings).toHaveLength(1)
    expect(headings[0]).toHaveTextContent(profile.name)
  })

  it('points every navigation link at a rendered section', () => {
    render(<App />)
    const nav = screen.getByRole('navigation', { name: 'Primary' })
    const hrefs = within(nav)
      .getAllByRole('link')
      .map((link) => link.getAttribute('href') ?? '')
    expect(hrefs.length).toBeGreaterThan(0)
    for (const href of hrefs) {
      expect(href.startsWith('#')).toBe(true)
      expect(document.getElementById(href.slice(1))?.tagName).toBe('SECTION')
    }
  })

  it('points every in-page link at an existing element', () => {
    render(<App />)
    const inPageLinks = screen
      .getAllByRole('link')
      .map((link) => link.getAttribute('href') ?? '')
      .filter((href) => href.startsWith('#') && href !== '#top')
    for (const href of inPageLinks) {
      expect(document.getElementById(href.slice(1))).not.toBeNull()
    }
  })

  it('identifies the build as development-only', () => {
    render(<App />)
    expect(screen.getByText(placeholderSite.notice ?? '')).toBeInTheDocument()
  })
})

describe('App in production mode', () => {
  it('renders the approved hero: name, title, introduction and headshot', async () => {
    await renderProductionApp()
    const headings = screen.getAllByRole('heading', { level: 1 })
    expect(headings).toHaveLength(1)
    expect(headings[0]).toHaveTextContent(profile.name)
    expect(screen.getByText(profile.title)).toBeInTheDocument()
    expect(screen.getByText(profile.introduction)).toBeInTheDocument()

    const photo = screen.getByRole('img', { name: profile.headshot?.alt })
    expect(photo).toHaveAttribute('src', profile.headshot?.src)
    expect(photo.getAttribute('src')).toMatch(/christopher-henning.*\.jpg$/)
    expect(photo).toHaveAttribute('width', '400')
    expect(photo).toHaveAttribute('height', '400')
  })

  it('renders the approved About section and education details', async () => {
    await renderProductionApp()
    const aboutRegion = screen.getByRole('region', { name: 'About' })
    for (const paragraph of about.paragraphs) {
      expect(within(aboutRegion).getByText(paragraph)).toBeInTheDocument()
    }
    const educationRegion = within(aboutRegion).getByRole('region', { name: 'Education' })
    expect(within(educationRegion).getByText(education[0].institution)).toBeInTheDocument()
    expect(within(educationRegion).getByText(education[0].degree)).toBeInTheDocument()
    for (const detail of education[0].details) {
      expect(within(educationRegion).getByText(detail.value)).toBeInTheDocument()
    }
  })

  it('renders the approved Experience timeline in content order', async () => {
    await renderProductionApp()
    const region = screen.getByRole('region', { name: 'Experience' })
    expect(region).toHaveAttribute('id', 'experience')
    expect(within(region).getAllByRole('heading', { level: 3 }).map((h) => h.textContent)).toEqual(
      experience.map((entry) => entry.role),
    )
    for (const entry of experience) {
      const heading = within(region).getByRole('heading', { level: 3, name: entry.role })
      expect(heading.nextElementSibling).toHaveTextContent(entry.organization)
      for (const highlight of entry.highlights) {
        expect(within(region).getByText(highlight)).toBeInTheDocument()
      }
    }
    expect(experience.map((entry) => entry.organization)).toEqual([
      'Local Government — Information Technology',
      'Public Water Utility',
      'Public Water Utility',
    ])
    const periods = Array.from(region.querySelectorAll('.timeline__period')).map((p) => p.textContent)
    expect(periods).toEqual(['2021 – Present', '2021', '2017 – 2021'])
  })

  it('lists About and Experience in the primary navigation, in page order', async () => {
    await renderProductionApp()
    const nav = screen.getByRole('navigation', { name: 'Primary' })
    expect(within(nav).getAllByRole('link').map((link) => [link.textContent, link.getAttribute('href')])).toEqual([
      ['About', '#about'],
      ['Experience', '#experience'],
    ])
  })

  it('keeps a valid heading hierarchy: one h1, then h2 sections with h3 subsections', async () => {
    const { container } = await renderProductionApp()
    const levels = Array.from(container.querySelectorAll('h1, h2, h3, h4, h5, h6')).map((h) => Number(h.tagName[1]))
    expect(levels.filter((level) => level === 1)).toHaveLength(1)
    expect(levels[0]).toBe(1)
    for (let i = 1; i < levels.length; i++) {
      expect(levels[i] - levels[i - 1]).toBeLessThanOrEqual(1)
    }
  })

  it('renders the approved profile links in the hero and footer', async () => {
    await renderProductionApp()
    for (const link of links) {
      const anchors = screen.getAllByRole('link', { name: `${link.label}, opens in a new tab` })
      expect(anchors).toHaveLength(2)
      for (const anchor of anchors) {
        expect(anchor).toHaveAttribute('href', link.href)
        expect(anchor).toHaveAttribute('rel', 'noopener noreferrer')
      }
    }
  })

  it('renders the copyright notice with the owner name and current year', async () => {
    await renderProductionApp()
    const footer = screen.getByRole('contentinfo')
    expect(within(footer).getByText(`© ${new Date().getFullYear()} ${profile.name}`)).toBeInTheDocument()
  })

  it('keeps the landmarks, skip link and navigation to rendered sections', async () => {
    await renderProductionApp()
    expect(screen.getByRole('banner')).toBeInTheDocument()
    expect(screen.getByRole('main')).toHaveAttribute('tabindex', '-1')
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Skip to main content' })).toHaveAttribute('href', '#main')
    const nav = screen.getByRole('navigation', { name: 'Primary' })
    for (const link of within(nav).getAllByRole('link')) {
      const id = (link.getAttribute('href') ?? '').slice(1)
      expect(document.getElementById(id)?.tagName).toBe('SECTION')
    }
  })

  it('excludes development placeholders', async () => {
    const { container } = await renderProductionApp()
    const text = container.textContent ?? ''
    expect(text).not.toContain('[PLACEHOLDER]')
    expect(text).not.toContain(placeholderSite.heading)
  })
})

describe('App without approved profile content', () => {
  it('falls back to the generic shell: one h1, no navigation, sections or footer', async () => {
    vi.resetModules()
    const shellContent: PortfolioContent = { site: productionSite, experience: [], education: [], links: [] }
    vi.doMock('./content', () => ({ content: shellContent }))
    try {
      const { default: ShellApp } = await import('./App')
      render(<ShellApp />)
      const headings = screen.getAllByRole('heading', { level: 1 })
      expect(headings).toHaveLength(1)
      expect(headings[0]).toHaveTextContent(productionSite.heading)
      expect(screen.queryByRole('navigation')).not.toBeInTheDocument()
      expect(screen.queryByRole('region')).not.toBeInTheDocument()
      expect(screen.queryByRole('contentinfo')).not.toBeInTheDocument()
      expect(screen.queryByRole('img')).not.toBeInTheDocument()
    } finally {
      vi.doUnmock('./content')
    }
  })
})
