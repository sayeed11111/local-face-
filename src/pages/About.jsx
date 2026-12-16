// About Us page. Layout by a teammate, texts from the Figma (src/data/i18n.js -> about).
import { Link } from 'react-router-dom'
import { useI18n } from '../components/useI18n.js'

import heroBg from '../assets/home/welcome-bg.webp'
import photo from '../assets/home/collection-2.webp'

export default function About() {
  const { t } = useI18n()
  const { about, breadcrumbs } = t

  return (
    <main className="pb-24">
      <nav aria-label="Breadcrumb" className="wrap flex gap-2.5 py-3 text-base">
        <Link to="/" className="hover:text-accent">{breadcrumbs.home}</Link>
        <span>/</span>
        <span>{breadcrumbs.about}</span>
      </nav>

      <section
        className="flex min-h-[360px] flex-col items-center justify-center bg-cover bg-center px-5 py-16 text-center"
        style={{ backgroundImage: `linear-gradient(rgb(0 0 0 / 0.55), rgb(0 0 0 / 0.75)), url(${heroBg})` }}
      >
        <h1 className="text-4xl font-medium leading-[1.36] md:text-[50px]">{about.title}</h1>
        <p className="mt-6 max-w-[746px] text-lg font-light leading-[27px] md:text-xl">{about.intro}</p>
      </section>

      <section className="wrap py-16 text-center lg:py-24">
        <h2 className="text-3xl font-medium text-accent md:text-[40px]">{about.storyTitle}</h2>
        <p className="mx-auto mt-6 max-w-[900px] text-lg font-light leading-[27px] md:text-xl">{about.story}</p>
      </section>

      <img src={photo} alt="" loading="lazy" className="h-[260px] w-full object-cover md:h-[460px]" />

      <section className="wrap pt-16 lg:pt-24">
        <h2 className="text-center text-3xl font-medium text-accent md:text-[40px]">{about.uniqueTitle}</h2>
        <div className="mt-10 grid gap-10 md:grid-cols-3">
          {about.unique.map((item) => (
            <article key={item.title}>
              <h3 className="text-xl font-bold leading-[27px]">{item.title}</h3>
              <p className="mt-3 text-base leading-[24px] text-white/80">{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="wrap pt-16 text-lg font-light leading-[27px] lg:pt-24">
        <p>{about.outro}</p>
        <p className="mt-4">{about.thanks}</p>
        <p className="mt-4">
          {about.signature[0]}
          <br />
          {about.signature[1]}
        </p>
      </section>

      <section className="wrap mt-16 border-t border-line pt-14 text-center">
        <h2 className="text-3xl font-medium text-accent">{about.promiseTitle}</h2>
        <p className="mx-auto mt-4 max-w-[700px] text-lg font-light leading-[27px]">{about.promise}</p>
      </section>
    </main>
  )
}
