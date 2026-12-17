// All pages of the site are listed here. Add a new page: make the file, then add one <Route>.
import { lazy, Suspense, useEffect, useRef } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'

import { I18nProvider } from './components/i18n.jsx'
import { Cart, useBagState } from './hooks/useCart'
import { Favorites, useFavoritesState } from './hooks/useFavorites'
import SiteLayout from './layout/SiteLayout.jsx'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import Services from './pages/Services.jsx'
import NotFound from './pages/NotFound.jsx'
import ProductListPage from './components/ProductListPage'
import ProductDetailPage from './components/ProductDetailPage'
import CartPage from './components/CartPage'

// loaded only when opened
const BlogPage = lazy(() => import('./blog/BlogPage.jsx'))
const ArticlePage = lazy(() => import('./blog/journal/ArticlePage.jsx'))
const AdminPage = lazy(() => import('./admin/AdminPage.jsx'))

// a new page starts at the top; a link like /#about scrolls to that section.
// Opening or closing an article picture (/blog/2/image/oud) keeps the scroll position.
function useScrollOnNavigate() {
  const { key, hash, pathname } = useLocation()
  const last = useRef(null)
  useEffect(() => {
    const page = pathname.replace(/\/image\/[^/]+$/, '')
    const previous = last.current
    last.current = { page, pathname }
    if (previous?.page === page && (previous.pathname !== page || pathname !== page)) return
    const target = hash && document.getElementById(hash.slice(1))
    if (target) target.scrollIntoView()
    else window.scrollTo({ top: 0, behavior: 'instant' })
  }, [key, hash, pathname])
}

export default function App() {
  const favorites = useFavoritesState()
  const bag = useBagState()
  const { pathname } = useLocation()
  useScrollOnNavigate()

  return (
    <I18nProvider>
      <Cart.Provider value={bag}>
        <Favorites.Provider value={favorites}>
          <Suspense fallback={<div className="min-h-screen" />}>
            <Routes>
              <Route element={<SiteLayout />}>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/services" element={<Services />} />
                <Route path="/products" element={<ProductListPage />} />
                <Route path="/products/:slug" element={<ProductDetailPage key={pathname} />} />
                <Route path="/cart" element={<CartPage />} />
                <Route path="/blog" element={<BlogPage />} />
                <Route path="/blog/:id" element={<ArticlePage />} />
                <Route path="/blog/:id/image/:imgId" element={<ArticlePage />} />
                <Route path="*" element={<NotFound />} />
              </Route>
              <Route path="/admin" element={<AdminPage />} />
            </Routes>
          </Suspense>
        </Favorites.Provider>
      </Cart.Provider>
    </I18nProvider>
  )
}
