import { Link } from 'react-router-dom'
import { useTranslete } from '../hooks/useTranslete'
import LanguagePicker from './LanguagePicker'

export default function ProductTrail({ product, cart = false }) {
  const { t } = useTranslete()
  return <div className="flex items-center justify-between gap-2 pt-3 text-xs sm:text-base">
    <p className="flex flex-wrap items-center gap-2.5">
      <Link to="/">{t('Home')}</Link> /
      <Link to="/products">{t('Products')}</Link>
      {cart && <><span>/</span><span>{t('Bag')}</span></>}
      {product && <><span>/</span><span className="font-light">{t(product.name)}</span></>}
    </p>
    <LanguagePicker />
  </div>
}
