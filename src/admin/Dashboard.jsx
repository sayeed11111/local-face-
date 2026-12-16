import OrderTable from './OrderTable.jsx'
import { card, customersOf, money } from './ui.js'

export default function Dashboard({ state, setState, go }) {
  const { products, orders } = state
  const revenue = orders.reduce((n, o) => (o.status === 'Completed' ? n + o.total : n), 0)
  const best = [...products].sort((a, b) => b.sold - a.sold).slice(0, 4)
  const stats = [
    ['Total products', products.length],
    ['Total orders', orders.length],
    ['Total customers', customersOf(orders).length],
    ['Revenue (completed)', money(revenue)],
  ]

  return (
    <div className="space-y-8">
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map(([label, value]) => (
          <div key={label} className={card}>
            <p className="text-sm text-gray-400">{label}</p>
            <p className="mt-4 text-3xl text-[#d9a451]">{value}</p>
          </div>
        ))}
      </div>

      <section className={card}>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl text-[#d9a451]">Recent orders</h2>
          <button type="button" onClick={() => go('Orders')} className="text-sm text-[#d9a451]">View all →</button>
        </div>
        <OrderTable orders={orders.slice(0, 5)} setState={setState} />
      </section>

      <section className={card}>
        <h2 className="mb-5 text-xl text-[#d9a451]">Best selling products</h2>
        <div className="grid grid-cols-2 gap-5 lg:grid-cols-4">
          {best.map((p) => (
            <div key={p.id}>
              <img src={p.image} alt={p.name} className="h-36 w-full rounded-lg bg-black object-contain" />
              <h3 className="mt-3">{p.name}</h3>
              <p className="mt-1 flex justify-between text-sm">
                <span className="text-[#d9a451]">{money(p.price)}</span>
                <span className="text-gray-400">Sold: {p.sold}</span>
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
