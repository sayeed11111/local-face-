import { Link } from 'react-router-dom'
import { useI18n } from '../components/useI18n.js'

export default function NotFound() {
  const { t } = useI18n()
  return (
    <main className="wrap py-32 text-center">
      <p className="text-6xl font-medium text-accent">404</p>
      <Link to="/" className="mt-8 inline-block rounded-[10px] border border-white px-8 py-3 font-bold hover:border-accent hover:text-accent">
        {t.nav.home}
      </Link>
    </main>
  )
}
