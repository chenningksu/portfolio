import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { Header } from './Header'

const navItems = [
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
]

function renderHeader(items = navItems) {
  render(<Header brand="Alex Example" navItems={items} />)
  return {
    toggle: () => screen.getByRole('button', { name: 'Menu' }),
  }
}

describe('Header', () => {
  it('renders a banner landmark with the brand linking to the top of the page', () => {
    renderHeader()
    expect(screen.getByRole('banner')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Alex Example' })).toHaveAttribute('href', '#top')
  })

  it('renders a labelled primary navigation with one link per item', () => {
    renderHeader()
    const nav = screen.getByRole('navigation', { name: 'Primary' })
    const links = Array.from(nav.querySelectorAll('a'))
    expect(links.map((link) => link.getAttribute('href'))).toEqual(['#about', '#projects'])
    expect(links.map((link) => link.textContent)).toEqual(['About', 'Projects'])
  })

  it('renders no navigation or menu button when there are no items', () => {
    renderHeader([])
    expect(screen.queryByRole('navigation')).not.toBeInTheDocument()
    expect(screen.queryByRole('button')).not.toBeInTheDocument()
  })

  describe('mobile menu', () => {
    it('is a disclosure button that controls the link list', () => {
      const { toggle } = renderHeader()
      expect(toggle().tagName).toBe('BUTTON')
      expect(toggle()).toHaveAttribute('aria-expanded', 'false')
      const controlledId = toggle().getAttribute('aria-controls')
      expect(controlledId).toBeTruthy()
      expect(document.getElementById(controlledId ?? '')?.tagName).toBe('UL')
    })

    it('opens and closes when the button is clicked', async () => {
      const user = userEvent.setup()
      const { toggle } = renderHeader()
      await user.click(toggle())
      expect(toggle()).toHaveAttribute('aria-expanded', 'true')
      await user.click(toggle())
      expect(toggle()).toHaveAttribute('aria-expanded', 'false')
    })

    it('opens with Enter and Space', async () => {
      const user = userEvent.setup()
      const { toggle } = renderHeader()
      toggle().focus()
      await user.keyboard('{Enter}')
      expect(toggle()).toHaveAttribute('aria-expanded', 'true')
      await user.keyboard(' ')
      expect(toggle()).toHaveAttribute('aria-expanded', 'false')
    })

    it('closes on Escape and returns focus to the button', async () => {
      const user = userEvent.setup()
      const { toggle } = renderHeader()
      await user.click(toggle())
      await user.tab()
      expect(screen.getByRole('link', { name: 'About' })).toHaveFocus()
      await user.keyboard('{Escape}')
      expect(toggle()).toHaveAttribute('aria-expanded', 'false')
      expect(toggle()).toHaveFocus()
    })

    it('closes when a link is chosen', async () => {
      const user = userEvent.setup()
      const { toggle } = renderHeader()
      await user.click(toggle())
      await user.click(screen.getByRole('link', { name: 'Projects' }))
      expect(toggle()).toHaveAttribute('aria-expanded', 'false')
    })
  })
})
