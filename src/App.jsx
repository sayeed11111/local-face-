import { useState } from 'react'
import { I18nProvider } from './components/i18n.jsx'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import OqilPages from './components/OqilPages.jsx'

export default function App() {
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
        <OqilPages/>
      </div>
    </I18nProvider>
  )
}
