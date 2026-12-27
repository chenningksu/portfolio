import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import App from './App'
import { placeholderSite } from './content/placeholders/site'

describe('App', () => {
  it('renders without crashing', () => {
    const { container } = render(<App />)
    expect(container).not.toBeEmptyDOMElement()
  })

  it('has a main landmark', () => {
    render(<App />)
    expect(screen.getByRole('main')).toBeInTheDocument()
  })

  it('has exactly one level-1 heading', () => {
    render(<App />)
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
  })

  it('shows development placeholder content in development mode', () => {
    // Vitest runs with import.meta.env.DEV === true.
    render(<App />)
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(placeholderSite.heading)
    expect(screen.getByText(/\[PLACEHOLDER\]/)).toBeInTheDocument()
  })
})
