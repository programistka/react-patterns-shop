import { useState } from 'react'

type UseControllableStateOptions<T> = {
  value: T | undefined
  defaultValue: T
  onChange?: (value: T) => void
}

export function useControllableState<T>({
  value: valueProp,
  defaultValue,
  onChange,
}: UseControllableStateOptions<T>) {
  const [internalValue, setInternalValue] = useState(defaultValue)
  const isControlled = valueProp !== undefined
  const value = isControlled ? valueProp : internalValue

  function setValue(next: T) {
    if (next === value) return
    if (!isControlled) setInternalValue(next)
    onChange?.(next)
  }

  return [value, setValue] as const
}
