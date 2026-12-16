// Our Services page. Layout and photos by a teammate, texts from the Figma (src/data/i18n.js -> services).
import { Link } from 'react-router-dom'
import { useI18n } from '../components/useI18n.js'

import hero from '../assets/services/hero.jpg'
import s1 from '../assets/services/service-1.jpg'
import s2 from '../assets/services/service-2.jpg'
import s3 from '../assets/services/service-3.jpg'
import s4 from '../assets/services/service-4.jpg'
import s5 from '../assets/services/service-5.jpg'
import s6 from '../assets/services/service-6.jpg'

// photo and which part of it stays visible when cropped, in the order of t.services.items
const photos = [[s1, '56% 50%'], [s2, '87% 50%'], [s3, '100% 50%'], [s4, '50% 77%'], [s5, '36% 50%'], [s6, '41% 50%']]

export default function Services() {
  const { t } = useI18n()
  const { services, breadcrumbs } = t

  return (
    <main className="pb-24">
      <nav aria-label="Breadcrumb" className="wrap flex gap-2.5 py-3 text-base">
        <Link to="/" className="hover:text-accent">{breadcrumbs.home}</Link>
        <span>/</span>
        <span>{breadcrumbs.services}</span>
      </nav>

      <section
        className="flex min-h-[420px] flex-col items-center justify-center bg-cover bg-center px-5 py-16 text-center lg:min-h-[560px]"
        style={{ backgroundImage: `linear-gradient(rgb(0 0 0 / 0.72), rgb(0 0 0 / 0.72)), url(${hero})` }}
      >
        <h1 className="text-4xl font-medium leading-[1.36] md:text-[50px]">{services.title}</h1>
        <p className="mt-8 max-w-[846px] text-lg font-light leading-[27px] md:text-xl">{services.intro}</p>
      </section>

      <section className="wrap flex flex-col gap-16 pt-20 lg:gap-24 lg:pt-32">
        {services.items.map((item, i) => (
          <article key={item.title} className="grid gap-8 lg:grid-cols-2 lg:items-center lg:gap-16">
            <div className={i % 2 ? 'lg:order-2' : ''}>
              <span className="block text-[56px] leading-none text-accent">{String(i + 1).padStart(2, '0')}.</span>
              <h2 className="mt-8 text-3xl leading-[1.25] md:text-[35px]">{item.title}</h2>
              <p className="mt-6 text-lg leading-[27px] md:text-xl">{item.text}</p>
            </div>
            <img
              src={photos[i][0]}
              alt=""
              loading="lazy"
              className="aspect-[698/500] w-full object-cover"
              style={{ objectPosition: photos[i][1] }}
            />
          </article>
        ))}
      </section>

      <section className="wrap pt-20 text-lg leading-[27px] md:text-xl lg:pt-28">
        {services.outro.map((text) => (
          <p key={text} className="mt-6">{text}</p>
        ))}
        <p className="mt-6">{services.signature}</p>
      </section>
    </main>
  )
}
