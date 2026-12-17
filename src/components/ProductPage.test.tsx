import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { kettle } from '../data/product'
import { ProductPage } from './ProductPage'

describe('ProductPage', () => {
  it('adds the chosen quantity to the cart', async () => {
    const user = userEvent.setup()
    const onAddToCart = vi.fn()
    render(<ProductPage product={kettle} onAddToCart={onAddToCart} />)

    await user.click(screen.getByRole('button', { name: 'Increase quantity' }))
    await user.click(screen.getByRole('button', { name: 'Increase quantity' }))
    await user.click(screen.getByRole('button', { name: 'Add to cart' }))

    expect(onAddToCart).toHaveBeenCalledWith(3)
  })

  it('submits a clamped value when Enter is pressed in the input', async () => {
    const user = userEvent.setup()
    const onAddToCart = vi.fn()
    render(<ProductPage product={kettle} onAddToCart={onAddToCart} />)
    const input = screen.getByRole('spinbutton', { name: 'Quantity' })

    await user.clear(input)
    await user.type(input, '12{Enter}')

    expect(onAddToCart).toHaveBeenCalledWith(kettle.maxPerOrder)
  })

  it('submits a clamped value when the button is clicked after typing', async () => {
    const user = userEvent.setup()
    const onAddToCart = vi.fn()
    render(<ProductPage product={kettle} onAddToCart={onAddToCart} />)
    const input = screen.getByRole('spinbutton', { name: 'Quantity' })

    await user.clear(input)
    await user.type(input, '12')
    await user.click(screen.getByRole('button', { name: 'Add to cart' }))

    expect(onAddToCart).toHaveBeenCalledWith(kettle.maxPerOrder)
  })
})
