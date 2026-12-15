import { createContext, useContext, useEffect, useState } from 'react'
import { products } from '../data/shopProducts'

const storageKey = 'local-face.bag.v1'
export const Cart = createContext(null)
export const useCart = () => useContext(Cart)

function restore() {
  try {
    return JSON.parse(localStorage.getItem(storageKey)).filter(item =>
      products.some(p => p.slug === item.slug) && [100,150].includes(item.ml)
      && Number.isSafeInteger(item.qty) && item.qty > 0)
  } catch { return [] }
}

export function useBagState() {
  const [items, setItems] = useState(restore)
  useEffect(() => {
    try { localStorage.setItem(storageKey, JSON.stringify(items)) } catch { /* Private browsing */ }
  }, [items])

  function add(slug, ml, qty) {
    const id = slug + '-' + ml
    setItems(old => old.some(row => row.id === id) ? old : [...old, { id, slug, ml, qty }])
  }
  function change(id, qty) {
    setItems(old => qty === 0 ? old.filter(row => row.id !== id)
      : old.map(row => row.id === id ? {...row, qty} : row))
  }
  function resize(row, ml) {
    if (row.ml === ml) return
    const id = row.slug + '-' + ml
    setItems(old => old.some(item => item.id === id)
      ? old.filter(item => item.id !== row.id).map(item => item.id === id
        ? { ...item, qty: item.qty + row.qty } : item)
      : old.map(item => item.id === row.id ? { ...item, ml, id } : item))
  }
  const lines = items.map(row => ({...row, product: products.find(p => p.slug === row.slug)}))
  const count = lines.reduce((sum, row) => sum + row.qty, 0)
  const total = lines.reduce((sum, row) => sum + row.qty * row.product.price, 0)
  return { lines, count, total, add, change, resize, clear: () => setItems([]) }
}
