// Admin data, kept in this browser (there is no server yet). The shop writes its orders here too.
import { useEffect, useState } from 'react'
import { products as catalog } from '../data/shopProducts'

const KEY = 'local-face.admin.v1'
export const categories = ['Best sellers', 'Golden collection', 'Signature scents']
export const statuses = ['Pending', 'Processing', 'Completed', 'Cancelled']
export const fallbackImage = catalog[0].image

function initialState() {
  const products = catalog.map((p, i) => ({
    id: p.slug,
    name: p.name,
    category: p.collection,
    price: p.price,
    stock: 10 + ((i * 7) % 25),
    sold: 0,
    image: p.image,
  }))
  return { products, orders: [], settings: { admin: 'Administrator', lowStock: 15 } }
}

export function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY))
    if (Array.isArray(saved?.products) && Array.isArray(saved?.orders) && saved.settings) return saved
  } catch {
    /* broken or unavailable storage: start fresh */
  }
  return initialState()
}

function save(state) {
  try {
    localStorage.setItem(KEY, JSON.stringify(state))
  } catch {
    /* private browsing: keep in memory only */
  }
}

// move stock out when an order takes items (direction 1), and back when it is cancelled (-1)
function moveStock(products, items, direction) {
  return products.map((p) => {
    const qty = items.filter((i) => i.productId === p.id).reduce((n, i) => n + i.qty, 0)
    return qty ? { ...p, stock: p.stock - qty * direction, sold: p.sold + qty * direction } : p
  })
}

export function addOrder(state, { id, customer, items, total }) {
  const order = { id, customer, items, total, status: 'Pending' }
  return { ...state, products: moveStock(state.products, items, 1), orders: [order, ...state.orders] }
}

export function setStatus(state, orderId, status) {
  const order = state.orders.find((o) => o.id === orderId)
  if (!order) return state
  let { products } = state
  const wasCancelled = order.status === 'Cancelled'
  if (wasCancelled !== (status === 'Cancelled')) {
    const lacking = wasCancelled && order.items.some((i) => (products.find((p) => p.id === i.productId)?.stock ?? i.qty) < i.qty)
    if (lacking) return state // not enough stock to bring the order back
    products = moveStock(products, order.items, wasCancelled ? 1 : -1)
  }
  return { ...state, products, orders: state.orders.map((o) => (o.id === orderId ? { ...o, status } : o)) }
}

// called by the shop checkout
export function recordShopOrder({ id, customer, lines, total }) {
  const items = lines.map((row) => ({ productId: row.slug, name: row.product.name, qty: row.qty }))
  save(addOrder(load(), { id: `#LF-${id}`, customer, items, total }))
}

export function useAdminStore() {
  const [state, setState] = useState(load)
  useEffect(() => save(state), [state])
  // an order placed in another tab shows up without reloading
  useEffect(() => {
    const onStorage = (e) => e.key === KEY && e.newValue && e.newValue !== JSON.stringify(state) && setState(load())
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [state])
  return [state, setState]
}
