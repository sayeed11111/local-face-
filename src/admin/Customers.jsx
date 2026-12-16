import { card, customersOf, money } from './ui.js'

export default function Customers({ state }) {
  const customers = customersOf(state.orders)
  return (
    <div className={card}>
      {!customers.length && <p className="text-gray-500">No customers yet.</p>}
      {customers.map((c) => (
        <div key={c.name} className="flex justify-between gap-4 border-b border-[#30271c] py-3">
          <span>{c.name}</span>
          <span className="text-gray-400">{c.count} order(s) · {money(c.spent)}</span>
        </div>
      ))}
    </div>
  )
}
