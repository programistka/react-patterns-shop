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
  const { labelProps, inputProps, decrementButtonProps, incrementButtonProps } = useQuantity({
    value,
    onChange,
    min,
    max,
  })

  if (variant === 'compact') {
    return (
      <div className="quantity-compact">
        <button {...decrementButtonProps} className="quantity-compact-button">
          −
        </button>
        <input {...inputProps} className="quantity-compact-input" aria-label={label} />
        <button {...incrementButtonProps} className="quantity-compact-button">
          +
        </button>
      </div>
    )
  }

  return (
    <div className="quantity">
      <label {...labelProps}>{label}</label>
      <div className="quantity-controls">
        <button {...decrementButtonProps} className="quantity-button">
          −
        </button>
        <input {...inputProps} className="quantity-input" />
        <button {...incrementButtonProps} className="quantity-button">
          +
        </button>
      </div>
      <p className="quantity-hint">Max {max} per order</p>
    </div>
  )
}
