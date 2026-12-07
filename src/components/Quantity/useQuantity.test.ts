import { renderHook } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { useQuantity } from './useQuantity'

describe('useQuantity', () => {
  it('returns spinbutton attributes for the input', () => {
    const { result } = renderHook(() => useQuantity({ value: 2, onChange: vi.fn(), max: 5 }))

    expect(result.current.inputProps).toMatchObject({
      role: 'spinbutton',
      'aria-valuenow': 2,
      'aria-valuemin': 1,
      'aria-valuemax': 5,
      value: '2',
    })
    expect(result.current.labelProps.htmlFor).toBe(result.current.inputProps.id)
  })

  it('disables the buttons at the limits', () => {
    const { result, rerender } = renderHook(
      ({ value }) => useQuantity({ value, onChange: vi.fn(), max: 5 }),
      { initialProps: { value: 1 } },
    )

    expect(result.current.decrementButtonProps.disabled).toBe(true)
    expect(result.current.incrementButtonProps.disabled).toBe(false)

    rerender({ value: 5 })

    expect(result.current.decrementButtonProps.disabled).toBe(false)
    expect(result.current.incrementButtonProps.disabled).toBe(true)
  })
})
