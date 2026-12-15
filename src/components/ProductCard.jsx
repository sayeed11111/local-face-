import { Link } from 'react-router-dom'
import { useTranslete } from '../hooks/useTranslete'
import FavoriteButton from './FavoriteButton'
import BagButton from './BagButton'

export function Stars({ rating = 5 }) {
  const { t } = useTranslete()
  return <span className="stars" role="img" aria-label={rating + ' ' + t('out of 5 stars')}>
    {[1, 2, 3, 4, 5].map(n => <svg key={n} viewBox="0 0 24 24" aria-hidden="true"
      fill={n <= rating ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.7">
      <path d="m12 2 2.9 6.8 7.1.6-5.5 4.8 1.7 7L12 17.4l-6.2 3.8 1.7-7L2 9.4l7.1-.6Z"/>
    </svg>)}
  </span>
}

export function ProductCard({ product, related = false }) {
  const { t, money } = useTranslete()
  return <article className="product-card">
    <BagButton product={product} compact />
    <FavoriteButton product={product} />
    <Link className="block" to={'/products/' + product.slug}>
      <img src={product.image} width="260" height="346" alt="" className="aspect-[260/346] w-full object-cover" />
      <div className="card-copy">
        <h3>{t(product.name)}</h3>
        {!related && <div className="flex items-center justify-center gap-2">
          <Stars rating={product.rating} /><small>({product.reviews})</small>
        </div>}
        <p className="flex justify-center gap-3 font-light">
          <strong className="font-semibold text-copper">{money(product.price)}</strong>
          <span>100{t('ml')}</span>
        </p>
      </div>
    </Link>
  </article>
}
