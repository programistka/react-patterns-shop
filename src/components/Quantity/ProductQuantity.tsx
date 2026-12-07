import { useQuantity } from './useQuantity'

type ProductQuantityProps = {
  value: number
  onChange: (value: number) => void
  max: number
}

export function ProductQuantity({ value, onChange, max }: ProductQuantityProps) {
  const { labelProps, inputProps, decrementButtonProps, incrementButtonProps } = useQuantity({
    value,
    onChange,
    max,
  })

  return (
    <div className="quantity">
      <label {...labelProps}>Quantity</label>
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
