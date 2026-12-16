import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { useCart } from '../hooks/useCart'
import { useFavorites } from '../hooks/useFavorites'
import { useTranslete } from '../hooks/useTranslete'
import { products } from '../data/shopProducts'
import { useI18n } from './useI18n.js'
import { languages, translations } from '../data/i18n.js'
import { SearchIcon, UserIcon, HeartIcon, BagIcon, MenuIcon } from './icons.jsx'
import logo from '../assets/logo.svg'

const navLinks = [
  ['home', '/'],
  ['shop', '/products'],
  ['about', '/about'],
  ['services', '/#collections'],
  ['blog', '/blog'],
]

// underline colour on the page you are on (section links like /#collections are never "active")
const NavItem = ({ to, className = '', ...props }) =>
  to.includes('#') ? (
    <Link to={to} className={className} {...props} />
  ) : (
    <NavLink to={to} end={to === '/'} className={({ isActive }) => `${className} ${isActive ? 'text-accent' : ''}`} {...props} />
  )

// EN | RU | UZ switch
export function LanguageSwitcher({ className = '' }) {
  const { lang, setLang, t } = useI18n()
  return (
    <div role="group" aria-label={t.header.language} className={`flex items-center rounded-[10px] border border-white/15 p-[3px] text-[13px] font-medium ${className}`}>
      {languages.map((code) => (
        <button
          key={code}
          type="button"
          lang={code}
          title={translations[code].meta.name}
          aria-pressed={lang === code}
          onClick={() => setLang(code)}
          className={`rounded-[7px] px-2 py-[3px] leading-5 transition ${lang === code ? 'bg-accent text-white' : 'text-white/60 hover:text-white'}`}
        >
          {translations[code].meta.short}
        </button>
      ))}
    </div>
  )
}

function IconButton({ label, active, count, onClick, children, className = '' }) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      aria-expanded={active}
      onClick={onClick}
      className={`relative transition hover:text-accent ${active ? 'text-accent' : 'text-white'} ${className}`}
    >
      {children}
      {count > 0 && (
        <span className="absolute -right-1.5 -top-1 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-accent px-1 text-[11px] font-bold text-white">
          {count}
        </span>
      )}
    </button>
  )
}

const field = 'h-10 rounded-[10px] bg-field px-3 text-base font-medium text-white outline-none placeholder:text-white/30 focus:ring-1 focus:ring-accent'

export default function Header() {
  const { t, fill } = useI18n()
  const shop = useTranslete()
  const { lines, count: bagCount, clear: clearBag } = useCart()
  const { saved } = useFavorites()
  const wishCount = saved.length
  const navigate = useNavigate()
  const { key } = useLocation()
  const [query, setQuery] = useState('')
  const [menu, setMenu] = useState(false)
  const [panel, setPanel] = useState(null) // 'search' | 'user' | 'wish' | 'bag'
  const [user, setUser] = useState(null)
  const [email, setEmail] = useState('')
  const [scrolled, setScrolled] = useState(false)

  // transparent over the hero (like the Figma), dark after scrolling
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setPanel(null)
        setMenu(false)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  // a click on a link inside a panel or the menu closes it
  const [openedAt, setOpenedAt] = useState(key)
  if (openedAt !== key) {
    setOpenedAt(key)
    setPanel(null)
    setMenu(false)
  }

  const toggle = (name) => {
    setMenu(false)
    setPanel((p) => (p === name ? null : name))
  }

  const submitSearch = (e) => {
    e.preventDefault()
    setPanel(null)
    navigate(query.trim() ? `/products?q=${encodeURIComponent(query.trim())}` : '/products')
  }

  const submitLogin = (e) => {
    e.preventDefault()
    if (!email.trim()) return
    setUser(email.split('@')[0])
    setPanel(null)
  }

  const solid = scrolled || panel || menu

  return (
    <header className={`sticky top-0 z-50 transition-colors duration-300 ${solid ? 'bg-black/85 backdrop-blur-md' : 'bg-transparent'}`}>
      <div className="wrap grid h-(--header-h) grid-cols-[1fr_auto] items-center gap-4 lg:grid-cols-[1fr_auto_1fr] lg:gap-8">
        <Link to="/" className="flex h-[41px] w-fit items-center" aria-label="Local Face">
          <img src={logo} alt="Local Face" width="172" height="27" className="h-[22px] w-auto lg:h-[27px]" />
        </Link>

        <nav className="hidden items-center gap-10 text-base font-medium xl:gap-[70px] lg:flex">
          {navLinks.map(([key, to]) => (
            <NavItem key={key} to={to} className="whitespace-nowrap transition hover:text-accent">
              {t.nav[key]}
            </NavItem>
          ))}
        </nav>

        <div className="flex items-center justify-end gap-3 sm:gap-4 xl:gap-6">
          <LanguageSwitcher />
          <IconButton label={t.header.search} active={panel === 'search'} onClick={() => toggle('search')} className="hidden sm:block">
            <SearchIcon className="size-7 lg:size-8" />
          </IconButton>
          <IconButton label={t.header.account} active={panel === 'user' || !!user} onClick={() => toggle('user')} className="hidden lg:block">
            <UserIcon className="size-8" />
          </IconButton>
          <IconButton label={t.header.wishlist} active={panel === 'wish'} count={wishCount} onClick={() => toggle('wish')} className="hidden lg:block">
            <HeartIcon className="size-8" />
          </IconButton>
          <IconButton label={t.header.bag} active={panel === 'bag'} count={bagCount} onClick={() => toggle('bag')}>
            <BagIcon className="size-7 lg:size-8" />
          </IconButton>
          <button
            type="button"
            className="transition hover:text-accent lg:hidden"
            aria-label={t.header.menu}
            aria-expanded={menu}
            onClick={() => {
              setPanel(null)
              setMenu(!menu)
            }}
          >
            <MenuIcon open={menu} className="size-7" />
          </button>
        </div>
      </div>

      {/* Dropdown panel for search / account / wishlist / bag */}
      {panel && (
        <div className="absolute inset-x-0 top-full border-t border-white/10 bg-black">
          <div className="wrap py-5 text-base">
            {panel === 'search' && (
              <form onSubmit={submitSearch} className="flex gap-3">
                <input
                  autoFocus
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={t.header.searchPh}
                  aria-label={t.header.search}
                  className={`${field} w-full`}
                />
                <button className="h-10 shrink-0 rounded-[10px] bg-accent px-5 font-bold">{t.header.search}</button>
              </form>
            )}

            {panel === 'user' &&
              (user ? (
                <div className="flex items-center justify-between gap-4">
                  <span>{fill(t.header.hello, { name: user })}</span>
                  <button
                    onClick={() => {
                      setUser(null)
                      setPanel(null)
                    }}
                    className="h-10 rounded-[10px] border border-white px-5 font-bold transition hover:border-accent hover:text-accent"
                  >
                    {t.header.signOut}
                  </button>
                </div>
              ) : (
                <form onSubmit={submitLogin} className="flex flex-col gap-3 sm:flex-row">
                  <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder={t.header.email} aria-label={t.header.email} className={`${field} sm:flex-1`} />
                  <input type="password" required placeholder={t.header.password} aria-label={t.header.password} className={`${field} sm:flex-1`} />
                  <button className="h-10 rounded-[10px] bg-accent px-6 font-bold">{t.header.signIn}</button>
                </form>
              ))}

            {panel === 'wish' &&
              (wishCount ? (
                <div>
                  <p>{fill(t.header.wishInfo, { n: wishCount })}</p>
                  <ul className="mt-3 flex flex-wrap gap-3">
                    {saved.map((slug) => (
                      <li key={slug}>
                        <Link to={`/products/${slug}`} className="block rounded-[10px] border border-white/20 px-3 py-2 hover:border-accent hover:text-accent">
                          {shop.t(products.find((p) => p.slug === slug).name)}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : (
                <p>{t.header.wishEmpty}</p>
              ))}

            {panel === 'bag' && (
              <div className="flex items-center justify-between gap-4">
                <p>{fill(t.header.bagInfo, { n: bagCount })}</p>
                <div className="flex gap-3">
                  <Link to="/cart" className="flex h-10 items-center rounded-[10px] bg-accent px-5 font-bold">
                    {t.header.openBag}
                  </Link>
                  {lines.length > 0 && (
                    <button onClick={clearBag} className="h-10 rounded-[10px] border border-white px-5 font-bold transition hover:border-accent hover:text-accent">
                      {t.header.clearBag}
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Mobile menu */}
      {menu && (
        <nav className="absolute inset-x-0 top-full border-t border-white/10 bg-black lg:hidden">
          <div className="wrap flex flex-col gap-5 py-6 text-lg font-medium">
            {navLinks.map(([key, to]) => (
              <NavItem key={key} to={to} onClick={() => setMenu(false)} className="transition hover:text-accent">
                {t.nav[key]}
              </NavItem>
            ))}
            <div className="flex items-center gap-6 border-t border-white/10 pt-5">
              <IconButton label={t.header.search} onClick={() => toggle('search')}>
                <SearchIcon className="size-7" />
              </IconButton>
              <IconButton label={t.header.account} active={!!user} onClick={() => toggle('user')}>
                <UserIcon className="size-7" />
              </IconButton>
              <IconButton label={t.header.wishlist} count={wishCount} onClick={() => toggle('wish')}>
                <HeartIcon className="size-7" />
              </IconButton>
            </div>
          </div>
        </nav>
      )}
    </header>
  )
}
