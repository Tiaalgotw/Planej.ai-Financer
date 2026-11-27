import { useEffect, useState, type PropsWithChildren } from 'react'
import { LanguageContext, type Language } from './languageContext'

const supportedLanguages: Language[] = ['en-US', 'pt-BR', 'ja-JP']

function getInitialLanguage(): Language {
  if (typeof window === 'undefined') {
    return 'en-US'
  }

  const storedLanguage = localStorage.getItem('language')

  return supportedLanguages.includes(storedLanguage as Language)
    ? (storedLanguage as Language)
    : 'en-US'
}

export function LanguageProvider({ children }: PropsWithChildren) {
  const [language, setLanguage] = useState<Language>(getInitialLanguage)

  useEffect(() => {
    localStorage.setItem('language', language)
    document.documentElement.lang = language
  }, [language])

  return (
    <LanguageContext.Provider value={{ language, setLanguage }}>
      {children}
    </LanguageContext.Provider>
  )
}
