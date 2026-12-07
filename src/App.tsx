import { useState } from 'react'
import { Cart } from './components/Cart'
import { ProductPage } from './components/ProductPage'
import type { CartLine } from './data/cart'
import { kettle, type Product } from './data/product'

export default function App() {
  const [cart, setCart] = useState<CartLine[]>([])

  function addToCart(product: Product, quantity: number) {
    setCart((lines) => {
      const existing = lines.find((line) => line.product.id === product.id)
      if (!existing) return [...lines, { product, quantity }]

      return lines.map((line) =>
        line.product.id === product.id
          ? { ...line, quantity: Math.min(product.maxPerOrder, line.quantity + quantity) }
          : line,
      )
    })
  }

  function changeQuantity(productId: string, quantity: number) {
    setCart((lines) =>
      lines.map((line) => (line.product.id === productId ? { ...line, quantity } : line)),
    )
  }

  return (
    <div className="shop">
      <ProductPage product={kettle} onAddToCart={(quantity) => addToCart(kettle, quantity)} />
      <Cart lines={cart} onQuantityChange={changeQuantity} />
    </div>
  )
}
