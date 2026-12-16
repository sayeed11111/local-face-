// Small shared helpers of the admin pages
export const card = 'rounded-xl border border-[#30271c] bg-[#171511] p-5 md:p-6'
export const input = 'w-full rounded-lg border border-[#383027] bg-[#211e19] p-3 text-white outline-none focus:border-accent'
export const money = (n) => `$${n.toLocaleString('en-US')}`

export const nextOrderId = (orders) => {
  const numbers = orders.map((o) => Number(o.id.replace('#ORD-', '')) || 0)
  return `#ORD-${String(Math.max(0, ...numbers) + 1).padStart(3, '0')}`
}

// cancelled orders do not count as money spent
export function customersOf(orders) {
  const map = new Map()
  for (const o of orders) {
    const c = map.get(o.customer) || { name: o.customer, count: 0, spent: 0 }
    c.count += 1
    if (o.status !== 'Cancelled') c.spent += o.total
    map.set(o.customer, c)
  }
  return [...map.values()].sort((a, b) => b.spent - a.spent)
}
