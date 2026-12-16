// Admin panel at /admin (built on the oqil branch).
import { useState } from 'react'
import { Link } from 'react-router-dom'
import logo from '../assets/logo.svg'
import { isSignedIn, signOut } from './auth.js'
import { addOrder, useAdminStore } from './store.js'
import { nextOrderId } from './ui.js'
import Login from './Login.jsx'
import Dashboard from './Dashboard.jsx'
import Products from './Products.jsx'
import Orders from './Orders.jsx'
import Customers from './Customers.jsx'
import Analytics from './Analytics.jsx'
import Settings from './Settings.jsx'

const pages = [
  ['Dashboard', '⌂', Dashboard],
  ['Products', '◇', Products],
  ['Orders', '▤', Orders],
  ['Customers', '♙', Customers],
  ['Analytics', '▥', Analytics],
  ['Settings', '⚙', Settings],
]

const sampleCustomers = ['Jasur Toshmatov', 'Nilufar Rasulova', 'Bekzod Nazarov', 'Malika Sobirova']
const pick = (list) => list[Math.floor(Math.random() * list.length)]

function Panel({ onSignOut }) {
  const [state, setState] = useAdminStore()
  const [active, setActive] = useState('Dashboard')
  const Page = pages.find(([name]) => name === active)[2]
  const initial = (state.settings.admin.trim()[0] || 'A').toUpperCase()

  const randomOrder = () => {
    const available = state.products.filter((p) => p.stock > 0)
    if (!available.length) return
    const product = pick(available)
    const qty = Math.min(product.stock, 1 + Math.floor(Math.random() * 2))
    setState(addOrder(state, {
      id: nextOrderId(state.orders),
      customer: pick(sampleCustomers),
      items: [{ productId: product.id, name: product.name, qty }],
      total: product.price * qty,
    }))
  }

  const menuButton = (name, icon) => (
    <button
      key={name}
      type="button"
      onClick={() => setActive(name)}
      aria-current={active === name ? 'page' : undefined}
      className={`flex shrink-0 items-center gap-3 rounded-lg px-3 py-2 text-left transition md:w-full md:py-3 ${
        active === name ? 'bg-accent text-white' : 'text-gray-400 hover:bg-[#211e19]'
      }`}
    >
      <span aria-hidden="true" className="text-xl">{icon}</span>
      {name}
    </button>
  )

  return (
    <div className="flex min-h-screen flex-col bg-[#0b0a09] text-white md:flex-row">
      <aside className="flex shrink-0 flex-col border-[#30271c] bg-[#12110f] p-4 md:w-64 md:border-r md:p-5">
        <Link to="/" title="Back to the site">
          <img src={logo} alt="Local Face" width="172" height="27" />
        </Link>
        <p className="mb-4 mt-2 text-[10px] tracking-[3px] text-gray-500 md:mb-10">ADMIN PANEL</p>
        <nav aria-label="Admin" className="flex gap-2 overflow-x-auto md:flex-col">
          {pages.map(([name, icon]) => menuButton(name, icon))}
        </nav>
        <button type="button" onClick={onSignOut} className="mt-3 w-fit text-sm text-red-400 hover:text-red-300 md:mt-auto md:pt-6">
          ↪ Logout
        </button>
      </aside>

      <main className="min-w-0 flex-1 p-5 md:p-8">
        <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <h1 className="text-2xl text-[#d9a451]">{active}</h1>
          <div className="flex items-center gap-3">
            <button type="button" onClick={randomOrder} className="rounded-lg bg-accent px-4 py-2 text-sm font-medium">
              + Sample order
            </button>
            <span className="text-sm text-gray-400">{state.settings.admin}</span>
            <span className="flex size-10 items-center justify-center rounded-full bg-accent font-bold">{initial}</span>
          </div>
        </header>
        <Page state={state} setState={setState} go={setActive} />
      </main>
    </div>
  )
}

export default function AdminPage() {
  const [signedIn, setSignedIn] = useState(isSignedIn)
  if (!signedIn) return <Login onSignIn={() => setSignedIn(true)} />
  return (
    <Panel
      onSignOut={() => {
        signOut()
        setSignedIn(false)
      }}
    />
  )
}
