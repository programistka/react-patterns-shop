import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import * as Tabs from './Tabs'

function renderTabs() {
  render(
    <Tabs.Root defaultValue="description">
      <Tabs.List label="Product details">
        <Tabs.Tab value="description">Description</Tabs.Tab>
        <Tabs.Tab value="specs">Specifications</Tabs.Tab>
        <Tabs.Tab value="reviews">Reviews</Tabs.Tab>
      </Tabs.List>
      <Tabs.Panel value="description">Description content</Tabs.Panel>
      <Tabs.Panel value="specs">Specifications content</Tabs.Panel>
      <Tabs.Panel value="reviews">Reviews content</Tabs.Panel>
    </Tabs.Root>,
  )
}

describe('Tabs', () => {
  it('shows the panel of the default tab', () => {
    renderTabs()

    expect(screen.getByRole('tab', { name: 'Description' })).toHaveAttribute('aria-selected', 'true')
    expect(screen.getByRole('tabpanel', { name: 'Description' })).toHaveTextContent('Description content')
    expect(screen.queryByRole('tabpanel', { name: 'Specifications' })).not.toBeInTheDocument()
  })

  it('switches the panel on click', async () => {
    const user = userEvent.setup()
    renderTabs()

    await user.click(screen.getByRole('tab', { name: 'Specifications' }))

    expect(screen.getByRole('tabpanel', { name: 'Specifications' })).toHaveTextContent('Specifications content')
  })

  it('moves focus and selection with arrow keys, Home and End', async () => {
    const user = userEvent.setup()
    renderTabs()

    await user.tab()
    expect(screen.getByRole('tab', { name: 'Description' })).toHaveFocus()

    await user.keyboard('{ArrowRight}')
    expect(screen.getByRole('tab', { name: 'Specifications' })).toHaveFocus()
    expect(screen.getByRole('tab', { name: 'Specifications' })).toHaveAttribute('aria-selected', 'true')

    await user.keyboard('{ArrowLeft}{ArrowLeft}')
    expect(screen.getByRole('tab', { name: 'Reviews' })).toHaveFocus()

    await user.keyboard('{Home}')
    expect(screen.getByRole('tab', { name: 'Description' })).toHaveFocus()

    await user.keyboard('{End}')
    expect(screen.getByRole('tab', { name: 'Reviews' })).toHaveFocus()
  })

  it('keeps only the selected tab in the tab sequence', async () => {
    const user = userEvent.setup()
    renderTabs()

    await user.tab()
    await user.tab()

    expect(screen.getByRole('tabpanel', { name: 'Description' })).toHaveFocus()
  })

  it('throws when a part is used outside Tabs.Root', () => {
    vi.spyOn(console, 'error').mockImplementation(() => {})

    expect(() => render(<Tabs.Tab value="description">Description</Tabs.Tab>)).toThrow(
      '<Tabs.Tab> must be used inside <Tabs.Root>',
    )
  })
})
