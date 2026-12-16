import { useState } from 'react'
import { categories, fallbackImage } from './store.js'
import { card, input, money } from './ui.js'

const empty = { name: '', category: categories[0], price: '', stock: '', image: '' }

export default function Products({ state, setState }) {
  const [form, setForm] = useState(null) // the product being added or edited
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [confirmId, setConfirmId] = useState(null)

  const shown = state.products.filter(
    (p) => p.name.toLowerCase().includes(search.toLowerCase()) && (category === 'All' || p.category === category),
  )
  const field = (key) => ({ value: form[key], onChange: (e) => setForm({ ...form, [key]: e.target.value }), className: input })

  const save = (e) => {
    e.preventDefault()
    const data = { ...form, price: Number(form.price), stock: Number(form.stock), image: form.image || fallbackImage }
    setState((s) => ({
      ...s,
      products: data.id
        ? s.products.map((p) => (p.id === data.id ? data : p))
        : [...s.products, { ...data, id: crypto.randomUUID(), sold: 0 }],
    }))
    setForm(null)
  }

  const remove = (id) => {
    if (confirmId !== id) return setConfirmId(id)
    setState((s) => ({ ...s, products: s.products.filter((p) => p.id !== id) }))
  }

  return (
    <div className={card}>
      <div className="mb-6 flex flex-wrap justify-between gap-4">
        <p className="text-sm text-gray-500">Manage the perfume collection</p>
        <button type="button" onClick={() => setForm(form ? null : empty)} className="rounded-lg bg-accent px-5 py-2">
          {form ? 'Cancel' : '+ Add product'}
        </button>
      </div>

      {form && (
        <form onSubmit={save} className="mb-8 grid gap-4 sm:grid-cols-2">
          <input required placeholder="Product name" aria-label="Product name" {...field('name')} />
          <select aria-label="Category" {...field('category')}>
            {categories.map((c) => <option key={c}>{c}</option>)}
          </select>
          <input required type="number" min="0" placeholder="Price" aria-label="Price" {...field('price')} />
          <input required type="number" min="0" placeholder="Stock" aria-label="Stock" {...field('stock')} />
          <input placeholder="Image URL (optional)" aria-label="Image URL" {...field('image')} />
          <button className="rounded-lg bg-accent p-3">{form.id ? 'Save changes' : 'Save product'}</button>
        </form>
      )}

      <div className="mb-6 flex flex-col gap-3 lg:flex-row">
        <input placeholder="Search products..." aria-label="Search products" value={search} onChange={(e) => setSearch(e.target.value)} className={`${input} lg:flex-1`} />
        <div className="flex flex-wrap gap-2">
          {['All', ...categories].map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={category === c}
              onClick={() => setCategory(c)}
              className={`rounded-lg px-4 py-2 text-sm ${category === c ? 'bg-accent' : 'border border-[#383027] bg-[#211e19] text-gray-300'}`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {shown.map((p) => (
          <div key={p.id} className="rounded-xl border border-[#383027] bg-[#211e19] p-4">
            <img src={p.image} alt={p.name} className="h-48 w-full rounded-lg bg-black object-contain" />
            <h3 className="mt-4 text-lg text-[#d9a451]">{p.name}</h3>
            <p className="text-sm text-gray-500">{p.category}</p>
            <p className="mt-3 flex justify-between">
              <span>{money(p.price)}</span>
              <span className="text-sm text-gray-400">Stock: {p.stock} · Sold: {p.sold}</span>
            </p>
            <button
              type="button"
              onClick={() => {
                setForm(p)
                window.scrollTo({ top: 0, behavior: 'smooth' })
              }}
              className="mt-4 w-full rounded-lg border border-accent py-2 text-[#d9a451]"
            >
              Edit
            </button>
            <button type="button" onClick={() => remove(p.id)} className="mt-3 w-full rounded-lg border border-red-900 py-2 text-red-400 hover:bg-red-950">
              {confirmId === p.id ? 'Click again to delete' : 'Delete'}
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}
