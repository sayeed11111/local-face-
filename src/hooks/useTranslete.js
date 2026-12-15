import { createContext, useContext } from 'react'
import { russian } from '../data/translations'

export const Language = createContext(null)

export function useTranslete() {
  const [lang, setLang] = useContext(Language)
  const t = text => lang === 'ru' ? russian[text] ?? text : text
  const money = amount => lang === 'en' ? '$ ' + amount.toFixed(2) : new Intl.NumberFormat(lang === 'ru' ? 'ru-RU' : 'en-US', {
    style: 'currency', currency: 'USD'
  }).format(amount)
  return { t, lang, setLang, money }
}
