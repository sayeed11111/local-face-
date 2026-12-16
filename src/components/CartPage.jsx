import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../hooks/useCart'
import { recordShopOrder } from '../admin/store'
import { useAddressBook } from '../hooks/useAddressBook'
import { useTranslete } from '../hooks/useTranslete'
import { steps, addressText, shipping, freeFrom, fields } from '../data/checkout'
import ProductTrail from './ProductTrail'
import CartItems from './CartItems'
import DeliveryForm from './DeliveryForm'
import Receipt from './Receipt'

function validPhone(phone) {
  return /^\+?[\d ()-]+$/.test(phone.trim()) && /^\d{7,15}$/.test(phone.replace(/\D/g, ''))
}

export default function CartPage() {
  const { lines, total, count, change, add, clear } = useCart()
  const { t, money } = useTranslete()
  const addresses = useAddressBook()
  const { address } = addresses
  const [step, setStep] = useState(0)
  const [delivery, setDelivery] = useState(0)
  const [payment, setPayment] = useState('Cash')
  const [note, setNote] = useState('')
  const [removed, setRemoved] = useState(null)
  const [order, setOrder] = useState(null)
  const feeFor = i => i === 0 && total >= freeFrom ? 0 : shipping[i].price
  const fee = feeFor(delivery)

  function go(next) {
    setStep(next)
    setRemoved(null)
    window.scrollTo({top: 0, behavior: 'instant'})
  }

  function undo() {
    const existing = lines.find(item => item.id === removed.id)
    if (existing) change(existing.id, existing.qty + removed.qty)
    else add(removed.slug, removed.ml, removed.qty)
    setRemoved(null)
  }

  function submit(event) {
    event.preventDefault()
    if (!lines.length) return
    if (step === 1) {
      for (const [key, , , optional] of fields) {
        const input = event.currentTarget.elements.namedItem(key)
        if (!optional && !address[key].trim()) {
          input.setCustomValidity(t('Required field'))
        } else if (key === 'phone' && !validPhone(address.phone)) {
          input.setCustomValidity(t('Enter a valid phone number'))
        }
        if (!input.reportValidity()) return
      }
      if (!addresses.confirm()) return
    }
    if (step < 2) return go(step + 1)
    const id = crypto.randomUUID().slice(0,8).toUpperCase()
    setOrder({ id, date: new Date(), lines, address, method: shipping[delivery], fee, total: total + fee, payment })
    recordShopOrder({ id, customer: address.name, lines, total: total + fee }) // shows up in /admin
    clear()
    go(0)
  }

  return <main className="page-shell checkout pb-20">
    <ProductTrail cart />
    {order ? <Receipt order={order} /> : <>
      <h1 className="mt-10 mb-7 text-center text-3xl font-medium text-copper sm:text-[42px]">
        {t(['Shopping bag', 'Delivery', 'Review order'][step])}
      </h1>
      {!!count && <ol className="steps">
        {steps.map((label,i) => <li key={label}>
          <button disabled={i > step} aria-current={i === step ? 'step' : undefined} onClick={() => go(i)}>
            <span>{step > i ? '✓' : i+1}</span>{t(label)}
          </button>
        </li>)}
      </ol>}
      {removed && <div role="status" className="mb-4 flex flex-wrap justify-between gap-3 rounded-xl bg-neutral-900 p-4">
        {t(removed.product.name)} · {t('Removed')}
        <button className="edit-link" onClick={undo}>{t('Undo')}</button>
      </div>}
      {!count ? <section className="my-16 text-center">
        <p className="mb-8 text-xl text-neutral-300">{t('Your bag is empty')}</p>
        <Link className="rounded-xl border px-6 py-3" to="/products">{t('Continue shopping')}</Link>
      </section> : <form onSubmit={submit} className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_360px] xl:gap-16 xl:grid-cols-[minmax(0,1fr)_395px]">
        <section className="min-w-0">
          {step === 0 && <>
            <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-copper-line pb-4">
              <h2>{t('Items')} ({count})</h2>
              <Link className="edit-link" to="/products">{t('Continue shopping')}</Link>
            </div>
            <CartItems onRemove={row => { setRemoved(row); change(row.id,0) }} />
          </>}
          {step === 1 && <DeliveryForm {...{addresses,delivery,setDelivery,feeFor,note,setNote}} />}
          {step === 2 && <>
            <div className="flex items-center justify-between gap-4">
              <h2>{t('Delivery address')}</h2>
              <button type="button" className="edit-link" onClick={() => go(1)}>{t('Edit')}</button>
            </div>
            <div className="my-6 border-y border-copper-line py-5 leading-8 wrap-anywhere">
              <p>{address.name} · {address.phone}</p>
              <p>{addressText(address)}</p>
              <p className="text-neutral-300">{t(shipping[delivery].name)} · {t(shipping[delivery].eta)}</p>
              {note && <p>{t('Courier instructions')} · {note}</p>}
            </div>
            <h2>{t('Payment')}</h2>
            {['Cash','Card'].map(method => <label key={method} className="choice">
              <input type="radio" name="payment" checked={payment === method} onChange={() => setPayment(method)} />
              {t(method)} · {t('On delivery')}
            </label>)}
            <p className="mt-5 text-sm text-neutral-400">{t('Demo only. No payment will be taken.')}</p>
          </>}
        </section>
        <aside className="panel min-w-0 lg:sticky lg:top-6">
          <h2>{t('Order summary')}</h2>
          {step > 0 && <div className="mt-4 space-y-3">
            {lines.map(row => <div className="flex items-center gap-3 text-sm" key={row.id}>
              <img src={row.product.image} alt="" className="w-10 rounded" />
              <p className="grow">{t(row.product.name)}<small className="block text-neutral-400">{row.ml} {t('ml')} × {row.qty}</small></p>
              {money(row.qty * row.product.price)}
            </div>)}
            <button type="button" className="edit-link" onClick={() => go(0)}>{t('Edit bag')}</button>
          </div>}
          <dl aria-live="polite" className="mt-6 space-y-4">
            <div><dt>{t('Subtotal')} ({count})</dt><dd>{money(total)}</dd></div>
            <div><dt>{t(delivery === 0 ? 'Standard delivery' : 'Express delivery')}</dt><dd>{fee ? money(fee) : t('Free')}</dd></div>
          </dl>
          {delivery === 0 && <div className="mt-5 text-sm text-neutral-300">
            <div className="mb-3 h-1 overflow-hidden rounded-full bg-neutral-700">
              <div className="h-full bg-copper" style={{width: Math.min(100, total/freeFrom*100) + '%'}} />
            </div>
            {total >= freeFrom ? t('Free standard delivery') : t('Free delivery in') + ' ' + money(freeFrom-total)}
          </div>}
          <div className="mt-6 flex flex-wrap justify-between gap-2 border-t border-white/15 pt-5 text-xl font-semibold">
            {t('Total')}<span className="text-[#e18b59]">{money(total+fee)}</span>
          </div>
          <button type="submit" className="add-button">{t(['Checkout','Review order','Place demo order'][step])}</button>
          {step > 0 && <button type="button" className="edit-link mx-auto mt-4 block" onClick={() => go(step-1)}>‹ {t('Previous')}</button>}
        </aside>
      </form>}
    </>}
  </main>
}
