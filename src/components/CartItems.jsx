import { Link } from 'react-router-dom'
import { useCart } from '../hooks/useCart'
import { useTranslete } from '../hooks/useTranslete'

export default function CartItems({ onRemove }) {
  const { lines, change, resize } = useCart()
  const { t, money } = useTranslete()
  return <div className="divide-y divide-white/10">
    {lines.map(row => <article className="bag-item" key={row.id}>
      <Link to={'/products/' + row.slug}>
        <img className="w-full rounded-xl" src={row.product.image} alt={t(row.product.name)} />
      </Link>
      <div className="min-w-0">
        <div className="flex flex-wrap items-start justify-between gap-1">
          <Link className="text-lg font-medium sm:text-2xl" to={'/products/' + row.slug}>{t(row.product.name)}</Link>
          <strong className="text-lg font-semibold text-[#de8657] sm:text-xl">{money(row.qty * row.product.price)}</strong>
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
          <select className="rounded-lg border border-white/20 bg-neutral-900 px-2 py-2"
            aria-label={t('Size') + ' · ' + t(row.product.name)} value={row.ml}
            onChange={e => resize(row, Number(e.target.value))}>
            {[100,150].map(ml => <option key={ml} value={ml}>{ml} {t('ml')}</option>)}
          </select>
          <span className="text-neutral-400">{money(row.product.price)} {t('each')}</span>
        </div>
        <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
          <div className="quantity h-11 w-32">
            <button type="button" disabled={row.qty === 1} aria-label={t('Decrease quantity')} onClick={() => change(row.id,row.qty-1)}>−</button>
            <b>{row.qty}</b>
            <button type="button" aria-label={t('Increase quantity')} onClick={() => change(row.id,row.qty+1)}>+</button>
          </div>
          <button type="button" className="edit-link" onClick={() => onRemove(row)}>{t('Remove')}</button>
        </div>
      </div>
    </article>)}
  </div>
}
