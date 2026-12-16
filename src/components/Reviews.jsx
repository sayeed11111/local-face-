import { useState } from 'react'
import { reviews, moreReviews } from '../data/details'
import { useTranslete } from '../hooks/useTranslete'
import { Stars } from './ProductCard'
import Modal from './Modal'

export default function Reviews({ product }) {
  const { t, lang } = useTranslete()
  const [expanded, setExpanded] = useState(false)
  const [writing, setWriting] = useState(false)
  const [entries, setEntries] = useState([])
  const count = product.reviews + entries.length
  const score = (product.rating * product.reviews + entries.reduce((sum, row) => sum + row[3], 0)) / count
  const displayed = [...entries, ...reviews, ...(expanded ? moreReviews : [])]

  function submit(event) {
    event.preventDefault()
    const values = new FormData(event.currentTarget)
    setEntries([[values.get('name'), new Date().toLocaleDateString(lang), values.get('text'), Number(values.get('rating'))], ...entries])
    setWriting(false)
  }

  return <section id="reviews" className="pt-16 pb-20 lg:pt-28 lg:pb-24">
    <h2 className="page-title mt-0! mb-9!">{t('Reviews')}</h2>
    <div className="mx-auto mb-16 grid max-w-[750px] items-center gap-8 md:grid-cols-[310px_1fr] md:gap-[120px]">
      <div className="rating-bars">
        {[5, 4, 3, 2, 1].map(n => {
          const votes = (product.rating === n ? product.reviews : 0) + entries.filter(row => row[3] === n).length
          const percent = Math.round(votes / count * 100) + '%'
          return <div key={n}>
            <span>{n} {lang === 'en' && n === 1 ? 'star' : t('stars')}</span>
            <i><b style={{width: percent}} /></i>
            <span>{percent}</span>
          </div>
        })}
      </div>
      <div className="rating-total">
        <Stars rating={Math.round(score)} />
        <p className="text-2xl">{Number(score.toFixed(2))} {{ ru: 'из', uz: '/' }[lang] ?? 'out of'} 5</p>
        {product.slug === 'luxurious-elixir' && <p className="mt-3">{t('99% of reviewers recommend this product')}</p>}
        <p className="mt-3 flex flex-wrap gap-x-10">{count} {t('reviews')}
          <button onClick={() => setWriting(true)}>＋ {t('Add a Review')}</button>
        </p>
      </div>
    </div>
    {displayed.map(([name, date, body, rating, avatar], index) => <article key={index} className="review">
      {avatar ? <img src={'/assets/' + avatar + '.png'} alt="" className="w-full rounded-full" />
        : <span className="grid aspect-square place-items-center rounded-full bg-[#564039]">{name[0]}</span>}
      <div>
        <Stars rating={rating || product.rating} />
        <p className="my-2 leading-8">{t(body)}</p>
        <p className="flex gap-8 sm:gap-16">{name}<span>{t(date)}</span></p>
      </div>
    </article>)}
    {!expanded && <button className="mx-auto block rounded-xl border px-16 py-3 font-semibold"
      onClick={() => setExpanded(true)}>{t('Load More')}</button>}
    {writing && <Modal title={t('Add a Review')} onClose={() => setWriting(false)}>
      <form onSubmit={submit} className="grid gap-4 [&_input]:rounded-lg [&_input]:border [&_input]:p-3">
        <input name="name" required maxLength={60} placeholder={t('Your name')} />
        <select name="rating" aria-label={t('Rating')} className="rounded-lg border bg-neutral-900 p-3">
          {[5,4,3,2,1].map(n => <option key={n} value={n}>{n} ★</option>)}
        </select>
        <textarea name="text" className="rounded-lg border p-3" required maxLength={800} placeholder={t('Your review')} />
        <button className="add-button">{t('Submit')}</button>
      </form>
    </Modal>}
  </section>
}
