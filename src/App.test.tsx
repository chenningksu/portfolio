import { render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import App from './App'
import { designPreview } from './content/placeholders/designPreview'
import { placeholderSite } from './content/placeholders/site'

describe('App', () => {
  it('renders without crashing', async () => {
    const { container } = render(<App />)
    expect(container).not.toBeEmptyDOMElement()
    await screen.findByRole('region', { name: designPreview.title })
  })

  it('has a main landmark that can receive focus from a skip link', async () => {
    render(<App />)
    const main = screen.getByRole('main')
    expect(main).toHaveAttribute('id', 'main')
    expect(main).toHaveAttribute('tabindex', '-1')
    await screen.findByRole('region', { name: designPreview.title })
  })

  it('has exactly one level-1 heading, including the design preview', async () => {
    render(<App />)
    await screen.findByRole('region', { name: designPreview.title })
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
  })

  it('shows development placeholder content in development mode', async () => {
    // Vitest runs with import.meta.env.DEV === true.
    render(<App />)
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(placeholderSite.heading)
    expect(screen.getAllByText(/\[PLACEHOLDER\]/).length).toBeGreaterThan(0)
    await screen.findByRole('region', { name: designPreview.title })
  })

  it('shows the design system preview in development mode', async () => {
    render(<App />)
    const preview = await screen.findByRole('region', { name: designPreview.title })
    expect(preview).toHaveTextContent(designPreview.typography.title)
    expect(screen.getByRole('link', { name: designPreview.buttons.primary })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: designPreview.buttons.secondary })).toBeInTheDocument()
  })

  it('omits the design preview and placeholders when not in development mode', async () => {
    vi.resetModules()
    vi.stubEnv('DEV', false)
    const { default: ProductionApp } = await import('./App')
    render(<ProductionApp />)
    expect(screen.queryByRole('region', { name: designPreview.title })).not.toBeInTheDocument()
    expect(screen.queryByText(/\[PLACEHOLDER\]/)).not.toBeInTheDocument()
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
  })
})
