import { useNavigate } from 'react-router-dom'
import { useCart } from '../hooks/useCart'
import { useTranslete } from '../hooks/useTranslete'

export default function BagButton({ product, ml = 100, qty = 1, compact = false }) {
  const navigate = useNavigate()
  const { lines, add } = useCart()
  const { t } = useTranslete()
  const added = lines.some(line => line.slug === product.slug && line.ml === ml)
  const label = t(added ? 'Added · Open bag' : 'Add to Bag')

  return <button type="button" aria-label={label + ' · ' + t(product.name)} title={label}
    className={compact ? 'card-action left-1' : 'add-button'}
    data-added={added} onClick={() => added ? navigate('/cart') : add(product.slug, ml, qty)}>
    {compact ? <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" strokeWidth="1.65"
      stroke="currentColor" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 7h16l1.5 14h-19ZM8 9V6a4 4 0 1 1 8 0v3" />
      {added && <path d="m8 14 3 3 5-5" />}
    </svg> : label}
  </button>
}
