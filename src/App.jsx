import { useEffect, useState } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'

// Home page (EN / RU / UZ)
import { I18nProvider } from './components/i18n.jsx'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'

// Shop pages (products, product detail, cart)
import { Cart, useBagState } from './hooks/useCart'
import { Language } from './hooks/useTranslete'
import { Favorites, useFavoritesState } from './hooks/useFavorites'
import ProductListPage from './components/ProductListPage'
import ProductDetailPage from './components/ProductDetailPage'
import CartPage from './components/CartPage'

function HomePage() {
  const [query, setQuery] = useState('')
  const [wishlist, setWishlist] = useState([]) // product ids
  const [bag, setBag] = useState([]) // product ids

  const toggleWish = (id) => setWishlist((w) => (w.includes(id) ? w.filter((x) => x !== id) : [...w, id]))
  const addToBag = (id) => setBag((b) => (b.includes(id) ? b.filter((x) => x !== id) : [...b, id]))

  return (
    <I18nProvider>
      {/* overflow-x-clip: decorative blurred lights may be wider than the screen */}
      <div className="min-h-screen overflow-x-clip">
        <Header query={query} setQuery={setQuery} wishCount={wishlist.length} bagCount={bag.length} clearBag={() => setBag([])} />
        <Home query={query} wishlist={wishlist} toggleWish={toggleWish} bag={bag} addToBag={addToBag} />
        <Footer />
      </div>
    </I18nProvider>
  )
}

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
          <Route path="/" element={<HomePage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/products" element={<ProductListPage />} />
          <Route path="/products/:slug" element={<ProductDetailPage key={pathname} />} />
        </Routes>
      </Favorites.Provider>
    </Cart.Provider>
  </Language.Provider>
}
