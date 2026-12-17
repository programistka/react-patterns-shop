import { act, renderHook } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { useControllableState } from './useControllableState'

describe('useControllableState', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('keeps its own state when value is undefined', () => {
    const onChange = vi.fn()
    const { result } = renderHook(() =>
      useControllableState({ value: undefined, defaultValue: 1, onChange, debugName: 'Test' }),
    )

    act(() => result.current[1](3))

    expect(result.current[0]).toBe(3)
    expect(onChange).toHaveBeenCalledWith(3)
  })

  it('only reports changes when value is controlled', () => {
    const onChange = vi.fn()
    const { result } = renderHook(() =>
      useControllableState({ value: 2, defaultValue: 1, onChange, debugName: 'Test' }),
    )

    act(() => result.current[1](3))

    expect(result.current[0]).toBe(2)
    expect(onChange).toHaveBeenCalledWith(3)
  })

  it('does not report a value that did not change', () => {
    const onChange = vi.fn()
    const { result } = renderHook(() =>
      useControllableState({ value: 2, defaultValue: 1, onChange, debugName: 'Test' }),
    )

    act(() => result.current[1](2))

    expect(onChange).not.toHaveBeenCalled()
  })

  it('warns when switching from uncontrolled to controlled', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    const { rerender } = renderHook(
      ({ value }) => useControllableState({ value, defaultValue: 1, debugName: 'Test' }),
      { initialProps: { value: undefined as number | undefined } },
    )

    rerender({ value: 2 })

    expect(warn).toHaveBeenCalledWith(
      expect.stringContaining('Test is changing from uncontrolled to controlled'),
    )
  })
})
