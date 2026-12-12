import { createContext, useContext } from 'react'

export const I18nContext = createContext(null)

// const { t, lang, setLang, fill, plural } = useI18n()
export const useI18n = () => useContext(I18nContext)
