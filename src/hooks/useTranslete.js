// Shop pages translate by the English sentence. The language itself comes from the header switcher.
import { useI18n } from '../components/useI18n.js'
import { russian } from '../data/translations'
import { uzbek } from '../data/uz'

const dictionaries = { ru: russian, uz: uzbek }

export function useTranslete() {
  const { lang, setLang } = useI18n()
  const t = text => dictionaries[lang]?.[text] ?? text
  const money = amount => lang === 'ru'
    ? new Intl.NumberFormat('ru-RU', { style: 'currency', currency: 'USD' }).format(amount)
    : '$ ' + amount.toFixed(2)
  return { t, lang, setLang, money }
}
