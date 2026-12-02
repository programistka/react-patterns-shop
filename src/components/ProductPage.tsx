import type { Product } from '../data/product'
import { ConfigTabs } from './ConfigTabs'

type ProductPageProps = {
  product: Product
}

export function ProductPage({ product }: ProductPageProps) {
  return (
    <main className="product">
      <h1>{product.name}</h1>
      <p className="price">{product.price} zł</p>

      <ConfigTabs
        items={[
          {
            id: 'description',
            label: 'Description',
            content: <p>{product.description}</p>,
          },
          {
            id: 'specs',
            label: 'Specifications',
            content: (
              <dl>
                {Object.entries(product.specs).map(([name, value]) => (
                  <div key={name}>
                    <dt>{name}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
            ),
          },
          {
            id: 'reviews',
            label: 'Reviews',
            content: (
              <ul>
                {product.reviews.map((review) => (
                  <li key={review.id}>
                    <strong>{review.author}</strong> ({review.rating}/5): {review.text}
                  </li>
                ))}
              </ul>
            ),
          },
        ]}
      />
    </main>
  )
}
