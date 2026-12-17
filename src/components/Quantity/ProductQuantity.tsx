import { useQuantity } from './useQuantity'

type ProductQuantityProps = {
  value?: number
  defaultValue?: number
  onChange?: (value: number) => void
  max: number
  name?: string
}

export function ProductQuantity({
  value,
  defaultValue,
  onChange,
  max,
  name,
}: ProductQuantityProps) {
  const { labelProps, inputProps, decrementButtonProps, incrementButtonProps } = useQuantity({
    value,
    defaultValue,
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
        <input {...inputProps} name={name} className="quantity-input" />
        <button {...incrementButtonProps} className="quantity-button">
          +
        </button>
      </div>
      <p className="quantity-hint">Max {max} per order</p>
    </div>
  )
}
