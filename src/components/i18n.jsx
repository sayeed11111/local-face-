import { useEffect, useMemo, useState } from 'react'
import { translations, languages, defaultLanguage } from '../data/i18n.js'
import { I18nContext } from './useI18n.js'

// 1) link like ?lang=ru, 2) language the user picked before, 3) browser language, 4) English
function detectLanguage() {
  const fromUrl = new URLSearchParams(window.location.search).get('lang')
  if (languages.includes(fromUrl)) return fromUrl
  const saved = localStorage.getItem('lang')
  if (languages.includes(saved)) return saved
  const browser = (navigator.language || '').slice(0, 2).toLowerCase()
  return languages.includes(browser) ? browser : defaultLanguage
}

export function I18nProvider({ children }) {
  const [lang, setLang] = useState(detectLanguage)

  useEffect(() => {
    localStorage.setItem('lang', lang)
    document.documentElement.lang = lang
  }, [lang])

  const value = useMemo(() => {
    const rules = new Intl.PluralRules(lang)
    // fill('Page {page} of {total}', { page: 1, total: 4 }) -> 'Page 1 of 4'
    const fill = (text, vars = {}) => text.replace(/\{(\w+)\}/g, (m, key) => (key in vars ? vars[key] : m))
    // plural({ one: '{n} review', other: '{n} reviews' }, 90) -> '90 reviews'
    const plural = (forms, n, vars) => fill(forms[rules.select(n)] ?? forms.other, { n, ...vars })
    return { lang, setLang, t: translations[lang], fill, plural }
  }, [lang])

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}
