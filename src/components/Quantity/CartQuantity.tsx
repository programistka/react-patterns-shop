import { useQuantity } from './useQuantity'

type CartQuantityProps = {
  productName: string
  value: number
  onChange: (value: number) => void
  max: number
}

export function CartQuantity({ productName, value, onChange, max }: CartQuantityProps) {
  const { inputProps, decrementButtonProps, incrementButtonProps } = useQuantity({
    value,
    onChange,
    max,
  })

  return (
    <div className="quantity-compact">
      <button {...decrementButtonProps} className="quantity-compact-button">
        −
      </button>
      <input
        {...inputProps}
        className="quantity-compact-input"
        aria-label={`Quantity of ${productName}`}
      />
      <button {...incrementButtonProps} className="quantity-compact-button">
        +
      </button>
    </div>
  )
}
