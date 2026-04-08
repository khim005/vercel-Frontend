"use client"

import { useRouter } from "next/navigation"
import { usePathname } from "next/navigation"
import { useLanguage } from "./LanguageProvider"


export default function LanguageSwitcher() {
  const router = useRouter()
  const pathname = usePathname()
  const { language } = useLanguage()

  const toggleLanguage = () => {
    const newLang = language === "en" ? "np" : "en"
    const newPath = pathname.replace(`/${language}`, `/${newLang}`)
    router.push(newPath)
  }

  return (

    <div  className="flex bg-red-600 rounded-full text-xs overflow-hidden">
      <button
      onClick={toggleLanguage}
      className="bg-white text-black px-3 py-1"
      aria-label="Switch language">
      {language === "en" ? "नेपाली" : "English"}
    </button>
    </div>
  )
}