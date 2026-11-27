import { createContext } from 'react'

export type Language = 'en-US' | 'pt-BR' | 'ja-JP'

interface LanguageContextType {
  language: Language
  setLanguage: (language: Language) => void
}

export const LanguageContext = createContext<LanguageContextType | undefined>(
  undefined,
)
