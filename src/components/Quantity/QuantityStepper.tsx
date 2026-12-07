import { useId, useState } from 'react'

type QuantityStepperProps = {
  label: string
  value: number
  onChange: (value: number) => void
  min?: number
  max?: number
  variant?: 'default' | 'compact'
}

export function QuantityStepper({
  label,
  value,
  onChange,
  min = 1,
  max = 10,
  variant = 'default',
}: QuantityStepperProps) {
  const inputId = useId()
  const [draft, setDraft] = useState<string | null>(null)

  function setValue(next: number) {
    setDraft(null)
    onChange(Math.min(max, Math.max(min, next)))
  }

  function commitDraft() {
    if (draft === null) return
    const parsed = Number.parseInt(draft, 10)
    setValue(Number.isNaN(parsed) ? value : parsed)
  }

  if (variant === 'compact') {
    return (
      <div className="quantity-compact">
        <button
          type="button"
          className="quantity-compact-button"
          aria-label="Decrease quantity"
          disabled={value <= min}
          onClick={() => setValue(value - 1)}
        >
          −
        </button>
        <input
          className="quantity-compact-input"
          aria-label={label}
          inputMode="numeric"
          value={draft ?? String(value)}
          onChange={(event) => setDraft(event.target.value)}
          onBlur={commitDraft}
        />
        <button
          type="button"
          className="quantity-compact-button"
          aria-label="Increase quantity"
          disabled={value >= max}
          onClick={() => setValue(value + 1)}
        >
          +
        </button>
      </div>
    )
  }

  return (
    <div className="quantity">
      <label htmlFor={inputId}>{label}</label>
      <div className="quantity-controls">
        <button
          type="button"
          className="quantity-button"
          aria-label="Decrease quantity"
          disabled={value <= min}
          onClick={() => setValue(value - 1)}
        >
          −
        </button>
        <input
          id={inputId}
          className="quantity-input"
          inputMode="numeric"
          value={draft ?? String(value)}
          onChange={(event) => setDraft(event.target.value)}
          onBlur={commitDraft}
        />
        <button
          type="button"
          className="quantity-button"
          aria-label="Increase quantity"
          disabled={value >= max}
          onClick={() => setValue(value + 1)}
        >
          +
        </button>
      </div>
      <p className="quantity-hint">Max {max} per order</p>
    </div>
  )
}
