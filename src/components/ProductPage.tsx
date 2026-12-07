import { useState } from 'react'
import type { Product } from '../data/product'
import { QuantityStepper } from './Quantity/QuantityStepper'
import * as Tabs from './Tabs/Tabs'

type ProductPageProps = {
  product: Product
  onAddToCart: (quantity: number) => void
}

export function ProductPage({ product, onAddToCart }: ProductPageProps) {
  const [quantity, setQuantity] = useState(1)

  return (
    <main className="product">
      <h1>{product.name}</h1>
      <p className="price">{product.price} zł</p>

      <div className="buy">
        <QuantityStepper
          label="Quantity"
          value={quantity}
          max={product.maxPerOrder}
          onChange={setQuantity}
        />
        <button type="button" className="add-to-cart" onClick={() => onAddToCart(quantity)}>
          Add to cart
        </button>
      </div>

      <Tabs.Root defaultValue="description">
        <Tabs.List label="Product details">
          <Tabs.Tab value="description">Description</Tabs.Tab>
          <Tabs.Tab value="specs">Specifications</Tabs.Tab>
          <Tabs.Tab value="reviews">
            Reviews <span className="badge">{product.reviews.length}</span>
          </Tabs.Tab>
        </Tabs.List>

        <Tabs.Panel value="description">
          <p>{product.description}</p>
        </Tabs.Panel>

        <Tabs.Panel value="specs">
          <dl>
            {Object.entries(product.specs).map(([name, value]) => (
              <div key={name}>
                <dt>{name}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </Tabs.Panel>

        <Tabs.Panel value="reviews">
          <ul>
            {product.reviews.map((review) => (
              <li key={review.id}>
                <strong>{review.author}</strong> ({review.rating}/5): {review.text}
              </li>
            ))}
          </ul>
        </Tabs.Panel>
      </Tabs.Root>
    </main>
  )
}
