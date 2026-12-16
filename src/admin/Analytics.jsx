import { categories } from './store.js'
import { card } from './ui.js'

export default function Analytics({ state }) {
  const { products, settings } = state
  const total = products.reduce((n, p) => n + p.sold, 0) || 1
  const low = products.filter((p) => p.stock <= settings.lowStock)

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <section className={card}>
        <h2 className="mb-5 text-xl text-[#d9a451]">Sales by category</h2>
        {categories.map((c) => {
          const sold = products.filter((p) => p.category === c).reduce((n, p) => n + p.sold, 0)
          return (
            <div key={c} className="mb-4">
              <p className="mb-1 flex justify-between text-sm">
                <span>{c}</span>
                <span className="text-gray-400">{sold} sold</span>
              </p>
              <div className="h-2 rounded bg-[#211e19]">
                <div className="h-2 rounded bg-accent" style={{ width: `${(sold / total) * 100}%` }} />
              </div>
            </div>
          )
        })}
      </section>

      <section className={card}>
        <h2 className="mb-5 text-xl text-[#d9a451]">Low stock</h2>
        {!low.length && <p className="text-gray-500">All products are well stocked.</p>}
        {low.map((p) => (
          <p key={p.id} className="flex justify-between border-b border-[#30271c] py-3">
            <span>{p.name}</span>
            <span className="text-red-400">{p.stock} left</span>
          </p>
        ))}
      </section>
    </div>
  )
}
