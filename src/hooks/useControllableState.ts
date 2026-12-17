import { useEffect, useRef, useState } from 'react'

type UseControllableStateOptions<T> = {
  value: T | undefined
  defaultValue: T
  onChange?: (value: T) => void
  debugName: string
}

export function useControllableState<T>({
  value: valueProp,
  defaultValue,
  onChange,
  debugName,
}: UseControllableStateOptions<T>) {
  const [internalValue, setInternalValue] = useState(defaultValue)
  const isControlled = valueProp !== undefined
  const value = isControlled ? valueProp : internalValue

  const wasControlledRef = useRef(isControlled)
  useEffect(() => {
    if (import.meta.env.DEV && wasControlledRef.current !== isControlled) {
      const from = wasControlledRef.current ? 'controlled' : 'uncontrolled'
      const to = isControlled ? 'controlled' : 'uncontrolled'
      console.warn(
        `${debugName} is changing from ${from} to ${to}. ` +
          'Decide between a controlled and an uncontrolled value for the lifetime of the component.',
      )
    }
    wasControlledRef.current = isControlled
  }, [isControlled, debugName])

  function setValue(next: T) {
    if (next === value) return
    if (!isControlled) setInternalValue(next)
    onChange?.(next)
  }

  return [value, setValue] as const
}
