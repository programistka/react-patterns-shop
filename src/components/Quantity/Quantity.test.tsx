import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useState } from 'react'
import { describe, expect, it, vi } from 'vitest'
import { CartQuantity } from './CartQuantity'
import { ProductQuantity } from './ProductQuantity'

function StatefulProductQuantity() {
  const [value, setValue] = useState(1)
  return <ProductQuantity value={value} onChange={setValue} max={5} />
}

function StatefulCartQuantity() {
  const [value, setValue] = useState(2)
  return <CartQuantity productName="Gooseneck kettle" value={value} onChange={setValue} max={5} />
}

describe('ProductQuantity', () => {
  it('changes the value with the buttons', async () => {
    const user = userEvent.setup()
    render(<StatefulProductQuantity />)

    await user.click(screen.getByRole('button', { name: 'Increase quantity' }))
    await user.click(screen.getByRole('button', { name: 'Increase quantity' }))

    expect(screen.getByRole('spinbutton', { name: 'Quantity' })).toHaveValue('3')
  })

  it('supports arrow keys, Home and End', async () => {
    const user = userEvent.setup()
    render(<StatefulProductQuantity />)
    const input = screen.getByRole('spinbutton', { name: 'Quantity' })

    await user.tab()
    expect(input).toHaveFocus()

    await user.keyboard('{ArrowUp}{ArrowUp}')
    expect(input).toHaveAttribute('aria-valuenow', '3')

    await user.keyboard('{ArrowDown}')
    expect(input).toHaveAttribute('aria-valuenow', '2')

    await user.keyboard('{End}')
    expect(input).toHaveAttribute('aria-valuenow', '5')

    await user.keyboard('{Home}')
    expect(input).toHaveAttribute('aria-valuenow', '1')
  })

  it('clamps a typed value when the input loses focus', async () => {
    const user = userEvent.setup()
    render(<StatefulProductQuantity />)
    const input = screen.getByRole('spinbutton', { name: 'Quantity' })

    await user.clear(input)
    await user.type(input, '12')
    await user.tab()

    expect(input).toHaveValue('5')
  })

  it('restores the previous value when the typed text is not a number', async () => {
    const user = userEvent.setup()
    render(<StatefulProductQuantity />)
    const input = screen.getByRole('spinbutton', { name: 'Quantity' })

    await user.clear(input)
    await user.type(input, 'abc{Enter}')

    expect(input).toHaveValue('1')
  })
})

describe('ProductQuantity without value', () => {
  it('keeps its own state and reports changes', async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()
    render(<ProductQuantity defaultValue={2} onChange={onChange} max={5} />)

    await user.click(screen.getByRole('button', { name: 'Increase quantity' }))

    expect(screen.getByRole('spinbutton', { name: 'Quantity' })).toHaveValue('3')
    expect(onChange).toHaveBeenCalledWith(3)
  })

  it('clamps defaultValue to the allowed range', () => {
    render(<ProductQuantity defaultValue={20} max={5} />)

    expect(screen.getByRole('spinbutton', { name: 'Quantity' })).toHaveAttribute(
      'aria-valuenow',
      '5',
    )
  })
})

describe('CartQuantity', () => {
  it('uses the product name as the label and the same behaviour', async () => {
    const user = userEvent.setup()
    render(<StatefulCartQuantity />)
    const input = screen.getByRole('spinbutton', { name: 'Quantity of Gooseneck kettle' })

    await user.click(input)
    await user.keyboard('{ArrowDown}')

    expect(input).toHaveAttribute('aria-valuenow', '1')
    expect(screen.getByRole('button', { name: 'Decrease quantity' })).toBeDisabled()
  })
})
