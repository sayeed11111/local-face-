import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useI18n } from './useI18n.js'
import { CopyrightIcon, SocialIcon } from './icons.jsx'
import { socials } from '../data/socials.js'
import logo from '../assets/logo.svg'
import footerBg from '../assets/home/footer-bg.webp'

// links for the "Pages" column: About Us, Shop, Contact Us, Services, Blog
const pageLinks = ['/#about', '/products', { hash: '#contact' }, '/#collections', '/blog']
const YEAR = new Date().getFullYear()

export default function Footer() {
  const { t, fill } = useI18n()
  const [email, setEmail] = useState('')
  const [done, setDone] = useState(false)

  const submit = (e) => {
    e.preventDefault()
    if (!email.trim()) return
    setDone(true)
    setEmail('')
    setTimeout(() => setDone(false), 3000)
  }

  const columns = [t.footer.categories, t.footer.shopping, t.footer.care, t.footer.pages]

  return (
    <footer id="contact" className="relative overflow-hidden">
      <img src={footerBg} alt="" aria-hidden="true" className="pointer-events-none absolute inset-0 -z-20 h-full w-full object-cover" />

      <div className="wrap pt-7">
        <div className="flex flex-col gap-12 lg:flex-row lg:gap-[146px]">
          {/* Newsletter */}
          <div className="flex w-full flex-col gap-[26px] lg:w-[333px] lg:shrink-0">
            <Link to="/" className="flex h-[41px] w-fit items-center" aria-label="Local Face">
              <img src={logo} alt="Local Face" width="172" height="27" />
            </Link>
            <h2 className="text-2xl font-medium leading-8">{t.footer.newsletterTitle}</h2>
            <p className="max-w-[304px] text-base leading-[22px]">{t.footer.newsletterText}</p>
            <div>
              <form onSubmit={submit} className="flex h-10 max-w-[333px] rounded-[10px] bg-field">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t.footer.emailPh}
                  aria-label={t.footer.emailPh}
                  className="min-w-0 flex-1 rounded-l-[10px] bg-transparent px-[11px] text-base font-medium outline-none placeholder:text-[#403f3f] focus:ring-1 focus:ring-accent"
                />
                <button className="min-w-[86px] shrink-0 px-3 rounded-r-[10px] bg-accent text-base font-medium transition hover:brightness-110">{t.footer.submit}</button>
              </form>
              {done && <p className="mt-2 text-sm text-accent">{t.footer.thanks}</p>}
            </div>
            <div className="flex gap-3">
              {socials.map((s) => (
                <a key={s.name} href={s.href} target="_blank" rel="noreferrer" aria-label={s.name} className="transition hover:scale-110">
                  <SocialIcon {...s} />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          <div className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-4 lg:flex lg:gap-[60px] lg:pt-14 xl:gap-[108px]">
            {columns.map((col, c) => (
              <div key={col.title}>
                <h3 className="text-base font-bold leading-[26px]">{col.title}</h3>
                <ul className="mt-2.5 flex flex-col gap-2.5 text-base leading-[22px]">
                  {col.items.map((label, i) => (
                    <li key={label}>
                      {c === 3 ? (
                        <Link to={pageLinks[i]} className="transition hover:text-accent">{label}</Link>
                      ) : (
                        <span>{label}</span> // no page for these yet
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-[47px] border-t border-line" />
        <p className="flex items-center justify-center gap-[3px] pb-10 pt-[47px] text-[11px] leading-[15px]">
          <CopyrightIcon />
          {fill(t.footer.rights, { year: YEAR })}
        </p>
      </div>
    </footer>
  )
}
