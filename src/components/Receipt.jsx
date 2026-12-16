import { useState } from 'react'
import { Link } from 'react-router-dom'
import { addressText } from '../data/checkout'
import { useTranslete } from '../hooks/useTranslete'

export default function Receipt({ order }) {
  const { t, money, lang } = useTranslete()
  const [copy, setCopy] = useState('Copy receipt')
  const text = [
    'Local Face · ' + t('Demo receipt') + ' #' + order.id,
    order.date.toLocaleString({ ru: 'ru-RU', uz: 'uz-UZ' }[lang] ?? 'en-US'),
    '',
    ...order.lines.map(row => t(row.product.name) + ' · ' + row.ml + ' ' + t('ml') + ' × ' + row.qty + ' — ' + money(row.product.price * row.qty)),
    '',
    addressText(order.address),
    t(order.method.name) + ' · ' + t(order.method.eta) + ' · ' + money(order.fee),
    t('Payment') + ' · ' + t(order.payment),
    t('Total') + ' · ' + money(order.total),
    t('Demo only. No payment will be taken.')
  ].join('\n')
  async function copyReceipt() {
    try {
      await navigator.clipboard.writeText(text)
      setCopy('Copied ✓')
    } catch { setCopy('Select and copy the text above') }
  }
  return <section className="mx-auto max-w-xl py-12 text-center">
    <h1 className="page-title">{t('Order complete')}</h1>
    <div className="panel">
      <pre className="text-left font-sans whitespace-pre-wrap select-all">{text}</pre>
      <button className="add-button" onClick={copyReceipt} aria-live="polite">{t(copy)}</button>
    </div>
    <Link className="edit-link mt-6 inline-block" to="/products">{t('Continue shopping')}</Link>
  </section>
}
