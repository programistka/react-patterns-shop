import { useState } from 'react'

type UseQuantityOptions = {
  value: number
  onChange: (value: number) => void
  min?: number
  max?: number
}

export function useQuantity({ value, onChange, min = 1, max = 10 }: UseQuantityOptions) {
  const [draft, setDraft] = useState<string | null>(null)

  function currentValue() {
    if (draft === null) return value
    const parsed = Number.parseInt(draft, 10)
    return Number.isNaN(parsed) ? value : parsed
  }

  function setValue(next: number) {
    setDraft(null)
    onChange(Math.min(max, Math.max(min, next)))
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

  return {
    inputValue: draft ?? String(value),
    canDecrement: value > min,
    canIncrement: value < max,
    decrement,
    increment,
    changeDraft: setDraft,
    commitDraft,
  }
}
