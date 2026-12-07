import { useId } from 'react'
import { useQuantity } from './useQuantity'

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
  const quantity = useQuantity({ value, onChange, min, max })

  if (variant === 'compact') {
    return (
      <div className="quantity-compact">
        <button
          type="button"
          className="quantity-compact-button"
          tabIndex={-1}
          aria-label="Decrease quantity"
          disabled={!quantity.canDecrement}
          onClick={quantity.decrement}
        >
          −
        </button>
        <input
          className="quantity-compact-input"
          aria-label={label}
          role="spinbutton"
          inputMode="numeric"
          aria-valuenow={quantity.value}
          aria-valuemin={quantity.min}
          aria-valuemax={quantity.max}
          value={quantity.inputValue}
          onChange={(event) => quantity.changeDraft(event.target.value)}
          onBlur={quantity.commitDraft}
          onKeyDown={quantity.handleKeyDown}
        />
        <button
          type="button"
          className="quantity-compact-button"
          tabIndex={-1}
          aria-label="Increase quantity"
          disabled={!quantity.canIncrement}
          onClick={quantity.increment}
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
          tabIndex={-1}
          aria-label="Decrease quantity"
          disabled={!quantity.canDecrement}
          onClick={quantity.decrement}
        >
          −
        </button>
        <input
          id={inputId}
          className="quantity-input"
          role="spinbutton"
          inputMode="numeric"
          aria-valuenow={quantity.value}
          aria-valuemin={quantity.min}
          aria-valuemax={quantity.max}
          value={quantity.inputValue}
          onChange={(event) => quantity.changeDraft(event.target.value)}
          onBlur={quantity.commitDraft}
          onKeyDown={quantity.handleKeyDown}
        />
        <button
          type="button"
          className="quantity-button"
          tabIndex={-1}
          aria-label="Increase quantity"
          disabled={!quantity.canIncrement}
          onClick={quantity.increment}
        >
          +
        </button>
      </div>
      <p className="quantity-hint">Max {max} per order</p>
    </div>
  )
}
