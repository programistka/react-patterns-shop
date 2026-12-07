import type { CartLine } from '../data/cart'
import { QuantityStepper } from './Quantity/QuantityStepper'

type CartProps = {
  lines: CartLine[]
  onQuantityChange: (productId: string, quantity: number) => void
}

export function Cart({ lines, onQuantityChange }: CartProps) {
  return (
    <aside className="cart" aria-labelledby="cart-heading">
      <h2 id="cart-heading">Cart</h2>
      {lines.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <ul className="cart-lines">
          {lines.map(({ product, quantity }) => (
            <li key={product.id} className="cart-line">
              <span>{product.name}</span>
              <QuantityStepper
                variant="compact"
                label={`Quantity of ${product.name}`}
                value={quantity}
                max={product.maxPerOrder}
                onChange={(next) => onQuantityChange(product.id, next)}
              />
              <span>{product.price * quantity} zł</span>
            </li>
          ))}
        </ul>
      )}
    </aside>
  )
}
