import { useFavorites } from '../hooks/useFavorites'
import { useTranslete } from '../hooks/useTranslete'

export function Heart({ filled }) {
  return <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24"
    stroke="currentColor" strokeWidth="1.7" fill={filled ? 'currentColor' : 'none'}>
    <path d="M12 21C10 19.6 2 14 2 8a5.5 5.5 0 0 1 10-3 5.5 5.5 0 0 1 10 3c0 6-8 11.6-10 13Z" />
  </svg>
}

export default function FavoriteButton({ product, detailed = false }) {
  const { saved, toggle } = useFavorites()
  const { t } = useTranslete()
  const active = saved.includes(product.slug)
  const label = t(active ? 'Remove from favorites' : 'Add to favorites')
  const layout = detailed ? 'ml-auto gap-3 py-2' :
    'card-action right-1'
  return <button type="button" title={label} aria-pressed={active}
    aria-label={label + ' · ' + t(product.name)} onClick={() => toggle(product.slug)}
    className={layout + ' flex items-center justify-center transition-colors hover:text-orange-300 aria-pressed:text-[#eb925e]'}>
    {detailed && t(active ? 'Wishlisted' : 'Wish list')}
    <Heart filled={active} />
  </button>
}
