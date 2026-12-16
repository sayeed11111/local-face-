import ProductTrail from './ProductTrail'
import { Link, useSearchParams } from 'react-router-dom'
import Modal from './Modal'
import { useState, useMemo } from 'react'
import { products } from '../data/shopProducts'
import { ProductCard } from './ProductCard'
import Dropdown from './Dropdown'
import { filters, offers } from '../data/catalog'
import { useTranslete } from '../hooks/useTranslete'

const PAGE_SIZE = 12

function Offer({ name: originalName, tagline, description, tone, reverse }) {
  const { t, lang } = useTranslete()
  const name = t(originalName)
  const [open, setOpen] = useState(false)
  const offer = t('Limited Time Offer') + ': ' + (tone === 'aqua' ? '20%' : '25%') +
    ({ ru: ' на парфюм ' + name, uz: ' — ' + name + ' atiriga chegirma!' }[lang] ?? ' OFF on ' + name + ' Perfume!')
  return <article className={'offer ' + tone + (reverse ? ' reverse' : '')}>
    <img className="offer-art" src={'/assets/' + tone + '.png'} alt={name} />
    <div className="offer-copy">
      <p className="offer-kicker">{offer}</p>
      <div>
        <h3>{name}</h3>
        <h4>{t(tagline)}</h4>
        <p>{t(description)}</p>
        <button onClick={() => setOpen(true)} className="mt-8 rounded-[10px] border px-8 py-2 text-sm font-semibold lg:mt-14">{t('Know More')}</button>
      </div>
    </div>
    {open && <Modal title={name} onClose={() => setOpen(false)}>
      <img src={'/assets/' + tone + '.png'} alt={name} className="mx-auto max-h-72" />
      <p className="mt-5 text-xl">{offer}</p>
      <p className="mt-3">{t(description)}</p>
    </Modal>}
  </article>
}

export default function ProductListPage() {
  const { t } = useTranslete()
  const [collection, setCollection] = useState('All collections')
  const [family, setFamily] = useState('All families')
  const [gender, setGender] = useState('All genders')
  const [occasion, setOccasion] = useState('All occasions')
  const [sort, setSort] = useState('Featured')
  const [page, setPage] = useState(1)
  const query = useSearchParams()[0].get('q')?.trim().toLowerCase() ?? ''
  const [lastQuery, setLastQuery] = useState(query)
  if (lastQuery !== query) {
    setLastQuery(query)
    setPage(1)
  }
  const controls = [[collection,setCollection],[family,setFamily],[gender,setGender],[occasion,setOccasion],[sort,setSort]]
  const visible = useMemo(() => {
    let result = products.filter(p =>
      (!query || p.name.toLowerCase().includes(query) || t(p.name).toLowerCase().includes(query)) &&
      (collection === 'All collections' || p.collection === collection) &&
      (gender === 'All genders' || p.category === gender) &&
      (occasion === 'All occasions' || p.occasion === occasion) &&
      (family === 'All families' || p.notes.some(n => n.toLowerCase().includes(family.toLowerCase())))
    )
    if (sort === 'Price: low to high') result = [...result].sort((a, b) => a.price - b.price)
    if (sort === 'Price: high to low') result = [...result].sort((a, b) => b.price - a.price)
    return result
  }, [collection, family, gender, occasion, sort, query, t])
  const pageCount = Math.max(1, Math.ceil(visible.length / PAGE_SIZE))
  const pageProducts = visible.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)
  function changePage(next) {
    setPage(next)
    window.scrollTo(0, 0)
  }
  return <main className="page-shell">

    <ProductTrail />
    <h1 className="mt-10 mb-3 text-center text-[27px] leading-[1.3] font-medium sm:text-[32px] text-copper">{t("Best Selling Products")}</h1>
    <section className="filter-bar" aria-label={t('Filter by')}>
      <strong>{t('Filter by')}</strong>
      {filters.map(([label, options], index) => {
        const [value, setter] = controls[index]
        return <Dropdown key={label} label={label} options={options} value={value}
          className={label === 'Sort by' ? 'sort-control' : ''} onChange={value => {
            setter(value)
            setPage(1)
          }} />
      })}
    </section>
    {query && <p className="-mt-8 mb-8 flex items-center gap-3 text-lg">
      «{query}» · {visible.length}
      <Link to="/products" className="rounded-lg border border-white/30 px-3 py-1 text-sm hover:border-accent">✕ {t('Close')}</Link>
    </p>}
    {pageProducts.length ? <div className="product-grid">
      {pageProducts.map(product => <ProductCard key={product.id} product={product} />)}
    </div> : <p>{t('No perfumes match those filters.')}</p>}
    <div role="group" className="flex items-center justify-between py-16 text-xl text-neutral-400 md:py-[72px] [&_button]:text-4xl"
      aria-label={t('Product pages')}>
      <button aria-label={t('Previous page')} onClick={() => changePage(page - 1)} disabled={page === 1}>‹</button>
      <span>{t('Page')} {page} {t('of')} {pageCount}</span>
      <button aria-label={t('Next page')} onClick={() => changePage(page + 1)} disabled={page === pageCount}>›</button>
    </div>
    <section className="special-offers">
      <h2>{t('Special Offers')}</h2>
      {offers.map(offer => <Offer key={offer.name} {...offer} />)}
    </section>
  </main>
}
