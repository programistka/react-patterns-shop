export type Review = {
  id: string
  author: string
  rating: number
  text: string
}

export type Product = {
  id: string
  name: string
  price: number
  description: string
  specs: Record<string, string>
  reviews: Review[]
  maxPerOrder: number
}

export const kettle: Product = {
  id: 'kettle',
  name: 'Gooseneck kettle',
  price: 189,
  description:
    'A 1 L stainless steel kettle with a narrow spout for pour-over coffee. Works on gas, electric and induction hobs.',
  specs: {
    Capacity: '1 L',
    Material: 'Stainless steel',
    Weight: '540 g',
    Hob: 'Gas, electric, induction',
  },
  reviews: [
    { id: 'r1', author: 'Anna', rating: 5, text: 'Precise pour, nice weight.' },
    { id: 'r2', author: 'Tomek', rating: 4, text: 'Handle gets warm after a few minutes.' },
  ],
  maxPerOrder: 5,
}
