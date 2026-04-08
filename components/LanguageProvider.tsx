"use client"

import { createContext,type ReactNode, useContext, useState, useEffect } from "react"

type LanguageProviderProps = {
  children: ReactNode
  lang: string
}

type LanguageContextType = {
  language: string
  setLanguage: (lang: string) => void
}

type Lang = "en" | "np"

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children, lang }: LanguageProviderProps) {
  const [language, setLanguage] = useState<Lang>(lang as Lang)

  // Sync with URL changes
  useEffect(() => {
    setLanguage(lang as Lang)
  }, [lang])

  const handleSetLanguage = (lang: string) => {
    setLanguage(lang as Lang)
  }

  return (
    <LanguageContext.Provider value={{ language, setLanguage: handleSetLanguage }}>
      {children}
    </LanguageContext.Provider>
  )
}

export const useLanguage = () => {
  const context = useContext(LanguageContext)
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider")
  }
  return context
}