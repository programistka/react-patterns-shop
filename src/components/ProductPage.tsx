import type { FormEvent } from 'react'
import type { Product } from '../data/product'
import { ProductQuantity } from './Quantity/ProductQuantity'
import * as Tabs from './Tabs/Tabs'

type ProductPageProps = {
  product: Product
  onAddToCart: (quantity: number) => void
}

export function ProductPage({ product, onAddToCart }: ProductPageProps) {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    onAddToCart(Number(formData.get('quantity')))
  }

  return (
    <main className="product">
      <h1>{product.name}</h1>
      <p className="price">{product.price} zł</p>

      <form className="buy" onSubmit={handleSubmit}>
        <ProductQuantity name="quantity" defaultValue={1} max={product.maxPerOrder} />
        <button type="submit" className="add-to-cart">
          Add to cart
        </button>
      </form>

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
