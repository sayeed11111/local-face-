// All perfumes from the Figma "Products List" page (names are brand names — not translated).
// reviews = number shown in brackets on the product card, e.g. "(90)".
import p01 from '../assets/products/product-01.webp'
import p02 from '../assets/products/product-02.webp'
import p03 from '../assets/products/product-03.webp'
import p04 from '../assets/products/product-04.webp'
import p05 from '../assets/products/product-05.webp'
import p06 from '../assets/products/product-06.webp'
import p07 from '../assets/products/product-07.webp'
import p08 from '../assets/products/product-08.webp'
import p09 from '../assets/products/product-09.webp'
import p10 from '../assets/products/product-10.webp'
import p11 from '../assets/products/product-11.webp'
import p12 from '../assets/products/product-12.webp'

export const products = [
  { id: 1, slug: 'luxurious-elixir-rough', name: 'Luxurious Elixir Rough', price: 220, volume: 100, reviews: 60, image: p01 },
  { id: 2, slug: 'the-golden-legacy', name: 'The Golden Legacy', price: 160, volume: 100, reviews: 103, image: p02 },
  { id: 3, slug: 'luxurious-elixir', name: 'Luxurious Elixir', price: 250, volume: 100, reviews: 90, image: p03 },
  { id: 4, slug: 'luxurious-essence', name: 'Luxurious Essence', price: 260, volume: 100, reviews: 212, image: p04 },
  { id: 5, slug: 'aurum-aura', name: 'Aurum Aura', price: 200, volume: 100, reviews: 103, image: p05 },
  { id: 6, slug: 'gleaming-gilt', name: 'Gleaming Gilt', price: 160, volume: 100, reviews: 103, image: p06 },
  { id: 7, slug: 'gilded-elixir-rough', name: 'Gilded Elixir Rough', price: 170, volume: 100, reviews: 103, image: p07 },
  { id: 8, slug: 'golden-luminary', name: 'Golden Luminary', price: 120, volume: 100, reviews: 103, image: p08 },
  { id: 9, slug: 'decadent-opal', name: 'Decadent Opal', price: 160, volume: 100, reviews: 40, image: p09 },
  { id: 10, slug: 'gilded-elixir', name: 'Gilded Elixir', price: 200, volume: 100, reviews: 10, image: p10 },
  { id: 11, slug: 'glamorous-gilt', name: 'Glamorous Gilt', price: 160, volume: 100, reviews: 121, image: p11 },
  { id: 12, slug: 'luxury-enigma', name: 'Luxury Enigma', price: 190, volume: 100, reviews: 103, image: p12 },
]

export const formatPrice = (price) => `$ ${price.toFixed(2)}`
