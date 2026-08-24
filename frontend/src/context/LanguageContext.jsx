import { useEffect, useMemo, useState } from 'react'
import { LanguageContext } from './languageContext.js'
import { locales } from '../locales/index.js'

const LANGUAGE_STORAGE_KEY = 'language'
const SUPPORTED_LANGUAGES = ['es', 'en']

function getInitialLanguage() {
  const storedLanguage = window.localStorage.getItem(LANGUAGE_STORAGE_KEY)

  if (SUPPORTED_LANGUAGES.includes(storedLanguage)) {
    return storedLanguage
  }

  return 'es'
}

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(getInitialLanguage)

  useEffect(() => {
    window.localStorage.setItem(LANGUAGE_STORAGE_KEY, language)
    document.documentElement.lang = language
  }, [language])

  const value = useMemo(
    () => ({
      language,
      t: locales[language],
      toggleLanguage: () => setLanguage((currentLanguage) => (currentLanguage === 'es' ? 'en' : 'es')),
    }),
    [language],
  )

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}
