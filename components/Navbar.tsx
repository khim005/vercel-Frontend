"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, X, Home, User, Briefcase, Mail, Calendar, Clock } from "lucide-react"
import DarkToggle from "./DarkToggle"
import LanguageSwitcher from "./LanguageSwitcher"
import { useLanguage } from "./LanguageProvider"
import NepaliDateTime from "./NepaliDateTime"
import NepaliDate from "nepali-date-converter"


const getNepaliTime = () => {
  const now = new Date()
  let hours = now.getHours()
  const minutes = now.getMinutes()
  
  // Convert to 12-hour format in Nepali
  const ampm = hours >= 12 ? "बेलुका" : "बिहान"
  hours = hours % 12
  hours = hours ? hours : 12
  
  // Format minutes with leading zero
  const minutesStr = minutes < 10 ? `0${minutes}` : minutes
  
  return `${hours}:${minutesStr} ${ampm}`
}

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()
  const { language } = useLanguage() || {}
  const lang = pathname.startsWith("/np") ? "np" : "en"
  const [currentTime, setCurrentTime] = useState(getNepaliTime())
  const [currentNepaliDate, setCurrentNepaliDate] = useState('');


   // --- Calculate Nepali Date ---
  useEffect(() => {
    const today = new Date();
    try {
        const nepaliDate = new NepaliDate(today);
        const formattedDate = nepaliDate.format('YYYY MMMM DD, ddd', 'np');
        setCurrentNepaliDate(formattedDate);
    } catch (error) {
        console.error("Error formatting Nepali date:", error);
        setCurrentNepaliDate("Error loading date");
    }
  }, []);

  const navItems = [
    { 
      key: "home", 
      icon: <Home className="w-4 h-4" />,
      en: "Home", 
      np: "गृहपृष्ठ",
      href: `/${lang}`
    },
    { 
      key: "about", 
      icon: <User className="w-4 h-4" />,
      en: "About", 
      np: "बारेमा",
      href: `/${lang}/about`
    },
    
    { 
      key: "contact", 
      icon: <Mail className="w-4 h-4" />,
      en: "Contact", 
      np: "सम्पर्क",
      href: `/${lang}/contact`
    }
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(getNepaliTime())
    }, 60000)

    return () => clearInterval(interval)
  }, [])
  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // Close mobile menu when route changes
  useEffect(() => {
    setIsOpen(false)
  }, [pathname])

  return (
    <>
      {/* Top Info Bar */}
      <div className="bg-linear-to-r from-blue-600 via-purple-600 to-pink-600 text-white text-xs sm:text-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-1.5 sm:py-2">
            <div className="flex items-center space-x-4 sm:space-x-6 overflow-x-auto">
              <div className="flex items-center space-x-1.5 sm:space-x-2">
              <Calendar className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
              <span>{currentNepaliDate}</span>
            </div>

              {/* Live Nepali Time */}
            <div className="flex items-center space-x-1.5 sm:space-x-2">
              <Clock className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
              <span>{currentTime}</span>
            </div>
            </div>
            <div className="hidden md:flex items-center space-x-4">
              <span className="text-xs">✨ Crafting digital experiences</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled 
          ? "bg-white/95 dark:bg-gray-900/95 backdrop-blur-lg shadow-lg border-b border-gray-200 dark:border-gray-800" 
          : "bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800"
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-14 sm:h-16">
            {/* Logo */}
            <Link 
              href={`/${lang}`} 
              className="flex items-center space-x-2 group"
            >
              <div className="relative">
                <div className="w-8 h-8 sm:w-10 sm:h-10 bg-linear-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center group-hover:rotate-12 transition-transform duration-300 shadow-md">
                  <span className="text-white font-bold text-lg sm:text-xl">KO</span>
                </div>
                <div className="absolute -inset-1 bg-linear-to-br from-blue-500 to-purple-600 rounded-lg blur opacity-20 group-hover:opacity-40 transition-opacity duration-300"></div>
              </div>
              <div className="hidden sm:flex flex-col">
                <span className="font-bold text-lg sm:text-xl bg-linear-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  Khim Oli
                </span>
                <span className="text-xs text-gray-500 dark:text-gray-400">
                  Frontend Developer
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-1">
              {navItems.map((item) => {
                const isActive = pathname === item.href || 
                  (item.key !== "home" && pathname.includes(`/${item.key}`))
                
                return (
                  <Link
                    key={item.key}
                    href={item.href}
                    className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all duration-200 relative group ${
                      isActive
                        ? "bg-linear-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 text-blue-600 dark:text-blue-400"
                        : "text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400"
                    }`}
                  >
                    {item.icon}
                    <span className="font-medium">
                      {lang === "np" ? item.np : item.en}
                    </span>
                    
                    {/* Active indicator */}
                    {isActive ? (
                      <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-1/2 h-0.5 bg-linear-to-r from-blue-500 to-purple-500 rounded-full"></div>
                    ) : (
                      <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-0 h-0.5 bg-linear-to-r from-blue-500 to-purple-500 rounded-full group-hover:w-1/2 transition-all duration-300"></div>
                    )}
                  </Link>
                )
              })}
            </div>

            {/* Right side controls */}
            <div className="flex items-center space-x-2 sm:space-x-3">
              {/* Desktop controls */}
              <div className="hidden md:flex items-center space-x-3">
                <LanguageSwitcher />
                <div className="w-px h-6 bg-gray-300 dark:bg-gray-700"></div>
                <DarkToggle />
              </div>

              {/* Mobile controls */}
              <div className="flex md:hidden items-center space-x-2">
                <LanguageSwitcher />
                <DarkToggle />
              </div>

              {/* Mobile menu button */}
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="md:hidden p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors ml-2"
                aria-label="Toggle menu"
              >
                {isOpen ? (
                  <X className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                ) : (
                  <Menu className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                )}
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {isOpen && (
            <div className="md:hidden py-4 border-t border-gray-200 dark:border-gray-800 animate-slideDown">
              <div className="flex flex-col space-y-1">
                {navItems.map((item) => {
                  const isActive = pathname === item.href
                  return (
                    <Link
                      key={item.key}
                      href={item.href}
                      onClick={() => setIsOpen(false)}
                      className={`flex items-center justify-between px-4 py-3 rounded-lg transition-all duration-200 ${
                        isActive
                          ? "bg-linear-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 text-blue-600 dark:text-blue-400"
                          : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        <div className={`p-1.5 rounded-md ${isActive ? 'bg-blue-100 dark:bg-blue-900/30' : 'bg-gray-100 dark:bg-gray-800'}`}>
                          {item.icon}
                        </div>
                        <span className="font-medium">
                          {lang === "np" ? item.np : item.en}
                        </span>
                      </div>
                      {isActive && (
                        <div className="w-2 h-2 bg-linear-to-r from-blue-500 to-purple-500 rounded-full animate-pulse"></div>
                      )}
                    </Link>
                  )
                })}
                
                {/* Mobile Contact Button */}
                <Link 
                  href={`/${lang}/contact`}
                  onClick={() => setIsOpen(false)}
                  className="mt-4 px-4 py-3 bg-linear-to-r from-blue-600 to-purple-600 text-white rounded-lg font-semibold text-center hover:from-blue-700 hover:to-purple-700 transition-all duration-300 active:scale-95 shadow-md"
                >
                  {lang === "np" ? "सम्पर्क गर्नुहोस्" : "Contact Me"}
                </Link>
              </div>
            </div>
          )}
        </div>
      </nav>
    </>
  )
}