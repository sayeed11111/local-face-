import { useState } from 'react'
import OrderTable from './OrderTable.jsx'
import { addOrder } from './store.js'
import { card, input, nextOrderId } from './ui.js'

export default function Orders({ state, setState }) {
  const [form, setForm] = useState(null)
  const [error, setError] = useState('')

  const open = () => {
    setError('')
    setForm(form ? null : { customer: '', productId: state.products.find((p) => p.stock > 0)?.id ?? '', qty: 1 })
  }

  const create = (e) => {
    e.preventDefault()
    const customer = form.customer.trim()
    const qty = Number(form.qty)
    const product = state.products.find((p) => p.id === form.productId)
    if (!customer) return setError('Enter the customer’s name.')
    if (!product) return setError('Choose a product.')
    if (!Number.isInteger(qty) || qty < 1) return setError('Quantity must be at least 1.')
    if (product.stock < qty) return setError(`Only ${product.stock} left in stock.`)
    setState(addOrder(state, {
      id: nextOrderId(state.orders),
      customer,
      items: [{ productId: product.id, name: product.name, qty }],
      total: product.price * qty,
    }))
    setForm(null)
  }

  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value })

  return (
    <div className={card}>
      <div className="mb-6 flex justify-end">
        <button type="button" onClick={open} className="rounded-lg bg-accent px-4 py-2 text-sm font-medium">
          {form ? 'Cancel' : '+ New order'}
        </button>
      </div>

      {form && (
        <form onSubmit={create} noValidate className="mb-6 grid gap-4 sm:grid-cols-[2fr_2fr_1fr_auto]">
          <input placeholder="Customer name" aria-label="Customer name" value={form.customer} onChange={set('customer')} className={input} />
          <select aria-label="Product" value={form.productId} onChange={set('productId')} className={input}>
            {state.products.map((p) => <option key={p.id} value={p.id}>{p.name} ({p.stock} left)</option>)}
          </select>
          <input type="number" min="1" aria-label="Quantity" value={form.qty} onChange={set('qty')} className={input} />
          <button className="rounded-lg bg-accent px-5 py-3">Create</button>
          {error && <p role="alert" className="text-sm text-red-400 sm:col-span-4">{error}</p>}
        </form>
      )}

      <OrderTable orders={state.orders} setState={setState} />
    </div>
  )
}
