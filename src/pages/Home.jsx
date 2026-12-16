import { Link, useNavigate } from 'react-router-dom'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, A11y } from 'swiper/modules'
import 'swiper/css'
import { useI18n } from '../components/useI18n.js'
import { CaretIcon, HeartIcon, BagIcon } from '../components/icons.jsx'
import { products, formatPrice } from '../data/products.js'
import { articles } from '../data/articles.js'
import { useCart } from '../hooks/useCart'
import { useFavorites } from '../hooks/useFavorites'
import { useTranslete } from '../hooks/useTranslete'

import heroBg from '../assets/home/hero-bg.webp'
import heroBottle from '../assets/home/hero-bottle.webp'
import welcomeBg from '../assets/home/welcome-bg.webp'
import valuesImg from '../assets/home/values.webp'
import valuesGlow from '../assets/home/values-glow.webp'
import cardBg from '../assets/home/card-bg.webp'
import saleBg from '../assets/home/sale-bg.webp'
import c1 from '../assets/home/collection-1.webp'
import c2 from '../assets/home/collection-2.webp'
import c3 from '../assets/home/collection-3.webp'
import c4 from '../assets/home/collection-4.webp'
import c5 from '../assets/home/collection-5.webp'
import c6 from '../assets/home/collection-6.webp'
import c7 from '../assets/home/collection-7.webp'

// "Our Collections" grid. Column widths and row heights are the Figma sizes (px at 1440 screen).
const COLLECTION_ROWS = [
  { cols: 'md:grid-cols-[460fr_730fr] md:gap-[46px]', ratio: 'md:aspect-[1236/460]', label: 'md:bottom-[31px]', items: [[0, c1], [1, c2]] },
  { cols: 'md:grid-cols-[558fr_632fr] md:gap-[46px]', ratio: 'md:aspect-[1236/480]', label: 'md:bottom-[35px]', items: [[2, c3], [3, c4]] },
  { cols: 'md:grid-cols-[320fr_436fr_392fr] md:gap-[44px]', ratio: 'md:aspect-[1236/480]', label: 'md:bottom-[38px]', items: [[4, c5], [5, c6], [6, c7]] },
]

// Decorative blurred light from the Figma (exported image, placed exactly as in the 1440px design)
const decor = (x, y, w, h) => ({ left: `calc(50% - ${720 - x}px)`, top: y, width: w, height: h })

function Button({ children, className = '', ...props }) {
  return (
    <button
      type="button"
      className={`inline-flex h-[50px] items-center justify-center rounded-[10px] bg-accent px-[30px] text-base font-black text-white transition hover:brightness-110 active:scale-[0.98] ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}

function SectionTitle({ children, className = '' }) {
  return <h2 className={`text-center text-4xl font-medium leading-[1.36] text-accent md:text-[50px] ${className}`}>{children}</h2>
}

// Swiper with the Figma caret arrows on both sides
function Slider({ name, items, breakpoints, render, className = '' }) {
  const { t } = useI18n()
  return (
    <div className={`flex items-center ${className}`}>
      <button type="button" aria-label={t.common.previous} className={`slider-arrow ${name}-prev`}>
        <CaretIcon />
      </button>
      <Swiper
        className="w-full min-w-0 flex-1"
        modules={[Navigation, A11y]}
        breakpoints={breakpoints}
        navigation={{ prevEl: `.${name}-prev`, nextEl: `.${name}-next` }}
        a11y={{ prevSlideMessage: t.common.previous, nextSlideMessage: t.common.next }}
      >
        {items.map((item) => (
          <SwiperSlide key={item.id} className="h-auto!">
            {render(item)}
          </SwiperSlide>
        ))}
      </Swiper>
      <button type="button" aria-label={t.common.next} className={`slider-arrow ${name}-next`}>
        <CaretIcon right />
      </button>
    </div>
  )
}

function ProductCard({ product }) {
  const { t, fill } = useI18n()
  const shop = useTranslete()
  const { lines, add, change } = useCart()
  const { saved, toggle } = useFavorites()
  const wished = saved.includes(product.slug)
  const line = lines.find((l) => l.slug === product.slug && l.ml === product.volume)
  const inBag = Boolean(line)
  const onWish = () => toggle(product.slug)
  const onAdd = () => (line ? change(line.id, 0) : add(product.slug, product.volume, 1))
  const page = `/products/${product.slug}`
  // On a computer the two small buttons appear on hover; on phones they are always visible.
  const action = (on) =>
    `flex size-9 items-center justify-center rounded-full bg-black/60 backdrop-blur transition hover:text-accent ${
      on ? 'text-accent' : 'text-white can-hover:opacity-0 can-hover:group-hover:opacity-100 can-hover:group-focus-within:opacity-100'
    }`
  return (
    <article
      className="group relative h-full overflow-hidden rounded-[10px] bg-black bg-cover bg-center px-[5px] pb-[25px] text-center"
      style={{ backgroundImage: `url(${cardBg})` }}
    >
      <div className="absolute right-3 top-3 z-10 flex flex-col gap-2">
        <button type="button" aria-label={t.common.addToWishlist} aria-pressed={wished} title={t.common.addToWishlist} onClick={onWish} className={action(wished)}>
          <HeartIcon filled={wished} className="size-5" />
        </button>
        <button type="button" aria-label={inBag ? t.common.inBag : t.common.addToBag} aria-pressed={inBag} title={inBag ? t.common.inBag : t.common.addToBag} onClick={onAdd} className={action(inBag)}>
          <BagIcon className="size-5" />
        </button>
      </div>
      <Link to={page} className="block">
        <img src={product.image} alt="" loading="lazy" className="mx-auto aspect-[250/360] w-full object-contain transition duration-500 group-hover:scale-[1.03]" />
        <h3 className="px-4 text-xl font-medium leading-[27px]">{shop.t(product.name)}</h3>
      </Link>
      <p className="mt-2 text-base leading-[22px]">
        <span className="font-bold text-accent">{formatPrice(product.price)}</span>
        <span className="ml-3 font-light">{fill(t.common.volume, { n: product.volume })}</span>
      </p>
    </article>
  )
}

function ArticleCard({ article }) {
  const { t } = useI18n()
  const text = t.articles[article.id]
  return (
    <article className="flex h-full flex-col">
      <img src={article.image} alt="" loading="lazy" className="aspect-square w-full object-cover" />
      <h3 className="mt-8 text-xl font-bold leading-[27px] lg:mt-[55px]">{text.title}</h3>
      <p className="mt-[5px] text-base leading-[22px]">{text.text}</p>
      <div className="mt-auto pt-6">
        <Link to={`/blog?post=${article.post}`} className="flex h-9 w-[141px] items-center justify-center rounded-[10px] border border-white text-sm font-bold transition hover:border-accent hover:text-accent">
          {t.common.readMore}
        </Link>
      </div>
    </article>
  )
}

export default function Home() {
  const { t } = useI18n()
  const home = t.home
  const navigate = useNavigate()
  const openShop = () => navigate('/products')

  return (
    <main className="pb-24 lg:pb-[167px]">
      {/* ===== HERO ===== */}
      <section id="home" className="relative -mt-(--header-h) overflow-hidden">
        <img src={heroBg} alt="" aria-hidden="true" className="pointer-events-none absolute -z-20 max-w-none select-none" style={decor(-633, -708, 2601, 2160)} />
        <div className="wrap flex flex-col gap-10 pb-14 pt-[calc(var(--header-h)+32px)] lg:min-h-[897px] lg:flex-row lg:items-center lg:justify-between lg:gap-[53px] lg:pb-[61px] lg:pt-[67px]">
          <div className="lg:max-w-[752px] lg:flex-1">
            <h1 className="text-[40px] font-light leading-[1.12] sm:text-5xl lg:text-[60px] lg:leading-[67px]">{home.hero.title}</h1>
            <p className="mt-[14px] max-w-[530px] text-lg font-light leading-[1.35] sm:text-2xl">{home.hero.text}</p>
            <Button className="mt-10 lg:mt-24" onClick={openShop}>
              {t.common.shopNow}
            </Button>
          </div>
          <img
            src={heroBottle}
            alt=""
            width="431"
            height="769"
            className="mx-auto w-full max-w-[300px] object-cover sm:max-w-[360px] lg:mx-0 lg:h-[769px] lg:w-[431px] lg:max-w-none lg:shrink-0"
          />
        </div>
      </section>

      {/* ===== WELCOME ===== */}
      <section id="about" className="relative flex min-h-[564px] items-center justify-center overflow-hidden px-5 py-16 md:items-start md:pt-[112px]">
        <img src={welcomeBg} alt="" aria-hidden="true" className="absolute inset-0 -z-10 h-full w-full object-cover" />
        <div className="text-center">
          <h2 className="text-balance text-4xl font-medium leading-[1.36] text-accent md:text-[50px]">{home.welcome.title}</h2>
          <p className="mx-auto mt-8 max-w-[746px] text-lg font-light leading-[27px] md:text-xl">{home.welcome.text}</p>
        </div>
      </section>

      {/* ===== OUR VALUES ===== */}
      <section className="relative grid lg:min-h-[575px] lg:grid-cols-[670fr_770fr]">
        <img src={valuesGlow} alt="" aria-hidden="true" className="pointer-events-none absolute -z-20 max-w-none select-none" style={decor(347, -555, 1823, 1624)} />
        <img src={valuesImg} alt="" className="aspect-[670/573] h-full w-full object-cover lg:aspect-auto" />
        <div className="flex flex-col justify-center px-5 py-14 lg:py-[76px] lg:pl-[81px] lg:pr-5">
          <div className="lg:max-w-[587px]">
            <h2 className="text-center text-4xl font-medium leading-[1.36] md:text-[50px]">{home.values.title}</h2>
            <p className="mt-8 indent-[44px] text-lg leading-[27px] md:text-xl">{home.values.p1}</p>
            <p className="mt-[27px] indent-[44px] text-lg leading-[27px] md:text-xl">{home.values.p2}</p>
          </div>
        </div>
      </section>

      {/* ===== BEST SELLING PRODUCTS ===== */}
      <section id="shop" className="wrap relative pt-24 lg:pt-[145px]">
        <SectionTitle>{home.best.title}</SectionTitle>
        <div className="mt-10 lg:mt-[55px]">
          <Slider
            name="prod"
            className="gap-2.5"
            items={products}
            breakpoints={{
              0: { slidesPerView: 1.25, spaceBetween: 16 },
              520: { slidesPerView: 2, spaceBetween: 20 },
              860: { slidesPerView: 3, spaceBetween: 28 },
              1200: { slidesPerView: 4, spaceBetween: 37 },
            }}
            render={(p) => <ProductCard product={p} />}
          />
        </div>
      </section>

      {/* ===== OUR COLLECTIONS ===== */}
      <section id="collections" className="wrap relative pt-20">
        <SectionTitle>{home.collections.title}</SectionTitle>
        <div className="mt-10 flex flex-col gap-4 md:mt-[55px] md:gap-[46px]">
          {COLLECTION_ROWS.map((row, r) => (
            <div key={r} className={`grid grid-cols-1 gap-4 ${row.cols} ${row.ratio}`}>
              {row.items.map(([i, img]) => (
                <Link key={i} to="/products" className="group relative block aspect-[4/3] overflow-hidden bg-zinc-900 md:aspect-auto">
                  <img src={img} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                  <span className={`absolute bottom-6 left-[23px] right-5 text-xl font-medium leading-8 [text-shadow:0_1px_10px_rgb(0_0_0/0.45)] md:text-2xl ${row.label}`}>
                    {home.collections.items[i]}
                  </span>
                </Link>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* ===== YEAR-END SALE ===== */}
      <section className="wrap relative mt-[67px]">
        <div className="relative flex min-h-[460px] items-center overflow-hidden lg:min-h-[538px]">
          <img src={saleBg} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover object-[72%_center]" />
          <div className="absolute inset-0 bg-linear-to-r from-black/80 via-black/40 to-transparent md:hidden" />
          <div className="relative max-w-[637px] px-6 py-14 md:px-8">
            <h2 className="text-4xl font-medium leading-[1.36] md:text-[50px]">{home.sale.title}</h2>
            <p className="mt-[17px] max-w-[570px] text-lg font-light leading-[27px] md:text-xl">{home.sale.text}</p>
            <Button className="mt-10 md:mt-[68px]" onClick={openShop}>
              {t.common.knowMore}
            </Button>
          </div>
        </div>
      </section>

      {/* ===== LATEST ARTICLES ===== */}
      <section id="blog" className="wrap relative pt-[70px]">
        <SectionTitle>{home.articles.title}</SectionTitle>
        <div className="mt-12 lg:mt-[101px]">
          <Slider
            name="art"
            items={articles}
            breakpoints={{
              0: { slidesPerView: 1.1, spaceBetween: 16 },
              640: { slidesPerView: 2, spaceBetween: 20 },
              1024: { slidesPerView: 3, spaceBetween: 23 },
            }}
            render={(a) => <ArticleCard article={a} />}
          />
        </div>
      </section>
    </main>
  )
}
