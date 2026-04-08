"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { 
  Mail, 
  Phone, 
  MapPin, 
  Github, 
  Linkedin, 
  Twitter, 
  Facebook,
  Instagram,
  Heart,
  Code,
  Globe,
  Calendar,
  Clock
} from "lucide-react"
import { useLanguage } from "./LanguageProvider"

export default function Footer() {
  const pathname = usePathname()
  const { language } = useLanguage() || {}
  const lang = pathname.startsWith("/np") ? "np" : "en"
  const currentYear = new Date().getFullYear()

  // Footer data in both languages
  const footerData = {
    quickLinks: {
      title: { en: "Quick Links", np: "द्रुत लिङ्कहरू" },
      links: [
        { en: "Home", np: "गृहपृष्ठ", href: "/" },
        { en: "About", np: "बारेमा", href: "/about" },
        { en: "Projects", np: "परियोजनाहरू", href: "/projects" },
        { en: "Contact", np: "सम्पर्क", href: "/contact" },
      ]
    },
    services: {
      title: { en: "Services", np: "सेवाहरू" },
      items: [
        { en: "Web Development", np: "वेब डिभेलपमेन्ट" },
        { en: "UI/UX Design", np: "UI/UX डिजाइन" },
        { en: "Frontend Development", np: "फ्रन्टएन्ड डिभेलपमेन्ट" },
        { en: "Responsive Design", np: "रिस्पोन्सिभ डिजाइन" },
      ]
    },
    contact: {
      title: { en: "Contact Info", np: "सम्पर्क जानकारी" },
      items: [
        { 
          icon: <Mail className="w-4 h-4" />, 
          text: "khimoli@gmail.com",
          href: "mailto:khimoli@gmail.com"
        },
        { 
          icon: <Phone className="w-4 h-4" />, 
          text: "+977 98XXXXXXX",
          href: "tel:+9779800000000"
        },
        { 
          icon: <MapPin className="w-4 h-4" />, 
          text: { en: "Kathmandu, Nepal", np: "काठमाडौं, नेपाल" },
          href: "https://maps.google.com/?q=Kathmandu,Nepal"
        },
      ]
    },
    social: {
      title: { en: "Connect With Me", np: "मसँग जोडिनुहोस्" },
      links: [
        { icon: <Github className="w-5 h-5" />, href: "https://github.com", label: "GitHub" },
        { icon: <Linkedin className="w-5 h-5" />, href: "https://linkedin.com", label: "LinkedIn" },
        { icon: <Twitter className="w-5 h-5" />, href: "https://twitter.com", label: "Twitter" },
        { icon: <Facebook className="w-5 h-5" />, href: "https://facebook.com", label: "Facebook" },
        { icon: <Instagram className="w-5 h-5" />, href: "https://instagram.com", label: "Instagram" },
      ]
    }
  }

  return (
    <footer className="bg-gray-900 text-gray-300 pt-12 pb-6 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
          
          {/* Brand/About Column */}
          <div className="space-y-4">
            <Link href={`/${lang}`} className="flex items-center space-x-2 group">
              <div className="w-10 h-10 bg-linear-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">KO</span>
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">Khim Oli</h3>
                <p className="text-sm text-gray-400">
                  {lang === "np" ? "फ्रन्टएन्ड डेभलपर" : "Frontend Developer"}
                </p>
              </div>
            </Link>
            
            <p className="text-sm text-gray-400">
              {lang === "np" 
                ? "रचनात्मक वेब समाधानहरू र उत्कृष्ट प्रयोगकर्ता अनुभवहरू सिर्जना गर्दै।" 
                : "Creating innovative web solutions and exceptional user experiences."
              }
            </p>
            
            {/* Current Time & Date */}
            <div className="pt-2 space-y-2">
              <div className="flex items-center space-x-2 text-sm">
                <Globe className="w-4 h-4 text-blue-400" />
                <span>Nepal Time (NPT)</span>
              </div>
              <div className="flex items-center space-x-2 text-sm">
                <Calendar className="w-4 h-4 text-green-400" />
                <span>{currentYear} ©</span>
              </div>
            </div>
          </div>

          {/* Quick Links Column */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">
              {footerData.quickLinks.title[lang as keyof typeof footerData.quickLinks.title]}
            </h3>
            <ul className="space-y-3">
              {footerData.quickLinks.links.map((link, index) => (
                <li key={index}>
                  <Link 
                    href={`/${lang}${link.href}`}
                    className="text-gray-400 hover:text-white transition-colors duration-200 flex items-center space-x-2"
                  >
                    <span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>
                    <span>{link[lang as keyof typeof link]}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Column */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">
              {footerData.services.title[lang as keyof typeof footerData.services.title]}
            </h3>
            <ul className="space-y-3">
              {footerData.services.items.map((service, index) => (
                <li key={index} className="flex items-center space-x-2">
                  <div className="w-1.5 h-1.5 bg-purple-500 rounded-full"></div>
                  <span className="text-gray-400">{service[lang as keyof typeof service]}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Social Column */}
          <div className="space-y-6">
            {/* Contact Info */}
            <div>
              <h3 className="text-lg font-semibold text-white mb-4">
                {footerData.contact.title[lang as keyof typeof footerData.contact.title]}
              </h3>
              <ul className="space-y-3">
                {footerData.contact.items.map((item, index) => (
                  <li key={index} className="flex items-start space-x-3">
                    <div className="text-blue-400 mt-0.5">{item.icon}</div>
                    <a 
                      href={item.href}
                      className="text-gray-400 hover:text-white transition-colors duration-200 text-sm"
                      target={item.href.startsWith('http') ? "_blank" : undefined}
                      rel={item.href.startsWith('http') ? "noopener noreferrer" : undefined}
                    >
                      {typeof item.text === 'object' ? item.text[lang as keyof typeof item.text] : item.text}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Social Links */}
            <div>
              <h3 className="text-lg font-semibold text-white mb-4">
                {footerData.social.title[lang as keyof typeof footerData.social.title]}
              </h3>
              <div className="flex space-x-4">
                {footerData.social.links.map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-blue-600 hover:scale-110 transition-all duration-300 group"
                    aria-label={social.label}
                  >
                    <div className="group-hover:scale-110 transition-transform duration-300">
                      {social.icon}
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-800 my-8"></div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          {/* Copyright */}
          <div className="text-sm text-gray-500 text-center md:text-left">
            <p>
              © {currentYear} Khim Oli. {lang === "np" 
                ? "सर्वाधिकार सुरक्षित।" 
                : "All rights reserved."
              }
            </p>
            <p className="mt-1">
              {lang === "np"
                ? "वेबसाइटमा नेपाली र अंग्रेजी दुवै भाषामा सामग्री उपलब्ध छ।"
                : "Website content available in both Nepali and English languages."
              }
            </p>
          </div>

          {/* Made with love */}
          <div className="flex items-center space-x-2 text-sm text-gray-500">
            <span>{lang === "np" ? "प्रेम संग निर्मित" : "Made with"}</span>
            <Heart className="w-4 h-4 text-red-500 fill-current animate-pulse" />
            <span>{lang === "np" ? "नेपालमा" : "in Nepal"}</span>
            <Code className="w-4 h-4 text-blue-400" />
          </div>

          {/* Back to top button */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="px-4 py-2 text-sm bg-gray-800 hover:bg-gray-700 rounded-lg transition-colors duration-200 flex items-center space-x-2"
          >
            <span>{lang === "np" ? "शीर्षमा जानुहोस्" : "Back to Top"}</span>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 10l7-7m0 0l7 7m-7-7v18" />
            </svg>
          </button>
        </div>
      </div>
    </footer>
  )
}