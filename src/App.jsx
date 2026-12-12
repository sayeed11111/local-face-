import { useEffect, useState } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { Cart, useBagState } from './hooks/useCart'
import { Language } from './hooks/useTranslete'
import ProductListPage from './components/ProductListPage'
import ProductDetailPage from './components/ProductDetailPage'
import CartPage from './components/CartPage'
import { Favorites, useFavoritesState } from './hooks/useFavorites'

export default function App() {
  const favorites = useFavoritesState()
  const bag = useBagState()
  const { pathname } = useLocation()
  const [lang, setLang] = useState(() => {
    try { return localStorage.getItem('local-face.lang') === 'ru' ? 'ru' : 'en' }
    catch { return 'en' }
  })
  useEffect(() => {
    document.documentElement.lang = lang
    try { localStorage.setItem('local-face.lang', lang) } catch { /* Private browsing */ }
  }, [lang])
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return <Language.Provider value={[lang, setLang]}>
    <Cart.Provider value={bag}>
      <Favorites.Provider value={favorites}>
        <Routes>
          <Route path="/cart" element={<CartPage />} />
          <Route path="/" element={<ProductListPage />} />
          <Route path="/products" element={<ProductListPage />} />
          <Route path="/products/:slug" element={<ProductDetailPage key={pathname} />} />
        </Routes>
      </Favorites.Provider>
    </Cart.Provider>
  </Language.Provider>
}
