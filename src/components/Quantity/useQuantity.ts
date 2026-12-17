import { useId, useState, type ComponentProps, type KeyboardEvent } from 'react'

type UseQuantityOptions = {
  value?: number
  defaultValue?: number
  onChange?: (value: number) => void
  min?: number
  max?: number
}

type UseQuantityResult = {
  labelProps: ComponentProps<'label'>
  inputProps: ComponentProps<'input'>
  decrementButtonProps: ComponentProps<'button'>
  incrementButtonProps: ComponentProps<'button'>
}

export function useQuantity({
  value: valueProp,
  defaultValue,
  onChange,
  min = 1,
  max = 10,
}: UseQuantityOptions): UseQuantityResult {
  const inputId = useId()
  const [internalValue, setInternalValue] = useState(clamp(defaultValue ?? min))
  const isControlled = valueProp !== undefined
  const value = isControlled ? valueProp : internalValue
  const [draft, setDraft] = useState<string | null>(null)

  function currentValue() {
    if (draft === null) return value
    const parsed = Number.parseInt(draft, 10)
    return Number.isNaN(parsed) ? value : parsed
  }

  function clamp(next: number) {
    return Math.min(max, Math.max(min, next))
  }

  function setValue(next: number) {
    const clamped = clamp(next)
    setDraft(null)
    if (!isControlled) setInternalValue(clamped)
    onChange?.(clamped)
  }

  function increment() {
    setValue(currentValue() + 1)
  }

  function decrement() {
    setValue(currentValue() - 1)
  }

  function commitDraft() {
    if (draft !== null) setValue(currentValue())
  }

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    switch (event.key) {
      case 'ArrowUp':
        increment()
        break
      case 'ArrowDown':
        decrement()
        break
      case 'Home':
        setValue(min)
        break
      case 'End':
        setValue(max)
        break
      case 'Enter':
        commitDraft()
        return
      default:
        return
    }
    event.preventDefault()
  }

  return {
    labelProps: { htmlFor: inputId },
    inputProps: {
      id: inputId,
      type: 'text',
      role: 'spinbutton',
      inputMode: 'numeric',
      autoComplete: 'off',
      'aria-valuenow': value,
      'aria-valuemin': min,
      'aria-valuemax': max,
      value: draft ?? String(value),
      onChange: (event) => setDraft(event.target.value),
      onBlur: commitDraft,
      onKeyDown: handleKeyDown,
    },
    decrementButtonProps: {
      type: 'button',
      tabIndex: -1,
      'aria-label': 'Decrease quantity',
      disabled: value <= min,
      onClick: decrement,
    },
    incrementButtonProps: {
      type: 'button',
      tabIndex: -1,
      'aria-label': 'Increase quantity',
      disabled: value >= max,
      onClick: increment,
    },
  }
}
