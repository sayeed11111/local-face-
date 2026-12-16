import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { products, featuredNotes } from '../data/shopProducts'
import { story } from '../data/details'
import { useCart } from '../hooks/useCart'
import { useTranslete } from '../hooks/useTranslete'
import ProductTrail from './ProductTrail'
import { ProductCard, Stars } from './ProductCard'
import BagButton from './BagButton'
import FavoriteButton from './FavoriteButton'
import Reviews from './Reviews'

function Gallery({ product }) {
  const [zoom, setZoom] = useState(false)
  const { t } = useTranslete()
  return <div className="gallery">
    <button className="gallery-photo" onClick={() => setZoom(!zoom)} aria-label={t(zoom ? 'Bottle' : 'Close-up')}>
      <img className={zoom ? 'scale-150' : ''} src={product.hero || product.image} alt={t(product.name)} />
    </button>
    <div className="flex items-center justify-center">
      {[false, true].map(value => <button key={String(value)} aria-label={t(value ? 'Close-up' : 'Bottle')}
        aria-pressed={zoom === value} onClick={() => setZoom(value)} className="grid h-9 w-5 place-items-center">
        <span className={'rounded-full bg-neutral-300 ' + (zoom === value ? 'size-2.5' : 'size-1.5')} />
      </button>)}
    </div>
  </div>
}

function Purchase({ product, description }) {
  const { t, money } = useTranslete()
  const { lines, change } = useCart()
  const [size, setSize] = useState(100)
  const [amounts, setAmounts] = useState({ 100: 1, 150: 1 })
  const line = lines.find(item => item.slug === product.slug && item.ml === size)
  const quantity = line?.qty ?? amounts[size]
  function update(qty) {
    if (line) change(line.id, qty)
    else setAmounts({ ...amounts, [size]: qty })
  }

  return <div className="purchase">
    <h1 className="mb-6 text-[32px] leading-snug font-medium lg:mb-8 lg:text-[40px]">{t(product.name)}</h1>
    <p className="mb-8 text-base leading-[1.38]">{description}</p>
    <div className="flex flex-wrap items-center gap-3 text-xs">
      <Stars rating={product.rating} />
      <span>({product.reviews})</span>
      <a href="#reviews" className="text-[10px] underline underline-offset-2">{t('Reviews and Ratings')}</a>
    </div>
    <div className="size-options">
      {[100, 150].map(ml => <button aria-pressed={size === ml} key={ml} onClick={() => setSize(ml)}>
        <img src={product.hero || product.image} alt="" />
        <span>{ml} {t('ml')}</span>
      </button>)}
    </div>
    <p className="my-8 text-2xl font-semibold text-copper">{money(product.price)}</p>
    <div className="max-w-[390px]">
      <div className="flex flex-wrap items-center gap-3 text-base sm:text-xl">
        <span>{t('Qty')}</span>
        <div className="quantity h-12 w-32 sm:w-[152px]">
          <button disabled={quantity === 1} aria-label={t('Decrease quantity')} onClick={() => update(quantity - 1)}>−</button>
          <b>{quantity}</b>
          <button aria-label={t('Increase quantity')} onClick={() => update(quantity + 1)}>+</button>
        </div>
        <FavoriteButton product={product} detailed />
      </div>
      <BagButton product={product} ml={size} qty={quantity} />
      <div className="mt-4 flex items-center gap-2 text-xs font-light">
        <img src="/assets/afterpay.png" width="87" height="27" alt="Afterpay" />
        {t('Shop now and pay later with 4 payments')}
      </div>
    </div>
  </div>
}

function Details({ product, description }) {
  const { t, lang } = useTranslete()
  const featured = product.slug === 'luxurious-elixir'
  const [top, heart, base] = product.notes.map(t)
  const copy = index => t(story[index]).replaceAll('Luxurious Elixir', t(product.name))
  return <section className="product-details">
    <h2>{t('Product Details')}</h2>
    <p>{description} {copy(0)}</p>
    <h2>{t('The Golden Overture')}</h2>
    <p>{featured ? copy(1) : lang === 'uz'
      ? `Yuqori nota — ${top}. Atir qalbida ${heart.toLowerCase()} notasi ochiladi. Kompozitsiyani ${base.toLowerCase()} yakunlaydi.`
      : lang === 'ru'
      ? `Верхняя нота — ${top}. Сердце аромата раскрывается нотой «${heart}». Завершает композицию ${base.toLowerCase()}.`
      : `${top} introduces ${t(product.name)}. A heart of ${heart.toLowerCase()} gives way to a soft base of ${base.toLowerCase()}.`}</p>
    <h2>{t('Key Notes')}</h2>
    <div className="notes">
      {featuredNotes.map((note, index) => <article key={note.label}>
        <h3 className="font-medium">{t(note.label)}</h3>
        <p>{t(featured ? note.notes : product.notes[index])}</p>
        {featured && <img src={note.image} alt="" className="mx-auto mt-6 w-[230px] max-w-full rounded-full" />}
      </article>)}
    </div>
    <h2>{t('The Heart of Elegance')}</h2>
    <p>{copy(2)}</p>
    <h2>{t('The Ultimate Expression of Luxury')}</h2>
    <p>{copy(3)}</p>
  </section>
}

function Discover() {
  const [start, setStart] = useState(0)
  const { t } = useTranslete()
  const items = [products[0], products[1], products[2], products[13],
    ...products.filter((_, i) => i > 2 && i !== 13)]
  const slide = delta => setStart((start + delta + items.length) % items.length)
  return <section className="pb-28">
    <h2 className="page-title">{t('Discover More')}</h2>
    <div className="flex items-center gap-2 sm:gap-5">
      <button className="arrow" aria-label={t('Previous')} onClick={() => slide(-1)}>‹</button>
      <div className="product-grid related grow">
        {[0, 1, 2, 3].map(i => {
          const item = items[(start + i) % items.length]
          return <ProductCard key={item.slug} product={item} related />
        })}
      </div>
      <button className="arrow" aria-label={t('Next')} onClick={() => slide(1)}>›</button>
    </div>
  </section>
}

export default function ProductDetailPage() {
  const { slug } = useParams()
  const { t, lang } = useTranslete()
  const product = products.find(item => item.slug === slug)
  if (!product) return <main className="page-shell py-24">
    <h1>{t('Fragrance not found')}</h1><Link to="/products">{t('Return to products')}</Link>
  </main>
  const notes = product.notes.map(t).join(', ')
  const description = {
    ru: t(product.name) + ' — композиция с нотами: ' + notes + '.',
    uz: t(product.name) + ' tarkibidagi notalar: ' + notes + '.',
  }[lang] ?? product.description

  return <main className="page-shell">
    <ProductTrail product={product} />
    <section className="detail-hero">
      <Gallery product={product} />
      <Purchase product={product} description={description} />
    </section>
    <Details product={product} description={description} />
    <Reviews product={product} />
    <Discover />
  </main>
}
