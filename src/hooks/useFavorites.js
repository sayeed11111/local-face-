import { createContext, useContext, useEffect, useState } from 'react'
import { products } from '../data/shopProducts'

const key = 'local-face.favorites.v1'
export const Favorites = createContext(null)
export const useFavorites = () => useContext(Favorites)

function restore() {
  try {
    const entries = JSON.parse(localStorage.getItem(key))
    if (Array.isArray(entries)) {
      return [...new Set(entries)].filter(slug => products.some(p => p.slug === slug))
    }
  } catch { /* Storage may be unavailable. */ }
  return []
}

export function useFavoritesState() {
  const [saved, setSaved] = useState(restore)
  useEffect(() => {
    try { localStorage.setItem(key, JSON.stringify(saved)) } catch { /* Keep in memory. */ }
  }, [saved])

  function toggle(slug) {
    setSaved(current => current.includes(slug)
      ? current.filter(id => id !== slug)
      : [slug, ...current])
  }
  return { saved, toggle }
}
