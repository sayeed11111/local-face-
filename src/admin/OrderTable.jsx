import { setStatus, statuses } from './store.js'
import { money } from './ui.js'

export default function OrderTable({ orders, setState }) {
  if (!orders.length) return <p className="text-gray-500">No orders yet. Orders placed in the shop appear here.</p>
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[600px] text-left text-sm">
        <thead className="border-b border-[#30271c] text-gray-500">
          <tr>
            <th className="py-4">Order ID</th>
            <th>Customer</th>
            <th>Products</th>
            <th>Total</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((order) => (
            <tr key={order.id} className="border-b border-[#30271c]">
              <td className="py-4 text-[#d9a451]">{order.id}</td>
              <td>{order.customer}</td>
              <td>{order.items.map((i) => (i.qty > 1 ? `${i.name} (x${i.qty})` : i.name)).join(', ')}</td>
              <td>{money(order.total)}</td>
              <td>
                <select
                  aria-label={`Status of ${order.id}`}
                  value={order.status}
                  onChange={(e) => setState((s) => setStatus(s, order.id, e.target.value))}
                  className="rounded border border-[#383027] bg-[#211e19] px-2 py-1 text-xs text-green-400"
                >
                  {statuses.map((s) => <option key={s}>{s}</option>)}
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
