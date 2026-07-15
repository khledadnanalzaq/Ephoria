'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import IconFillButton from './IconFillButton'

interface Props {
  dict: any
  lang: string
}

const navKeys = ['home', 'services', 'beforeAfter', 'about', 'contact'] as const

export default function Header({ dict, lang }: Props) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const isRTL = lang === 'ar'

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollTo = (id: string) => {
    setMobileOpen(false)
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-cream/95 backdrop-blur-md shadow-lg' : 'bg-transparent'
      }`}
      dir={isRTL ? 'rtl' : 'ltr'}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link href={`/${lang}`} className="flex items-center gap-2">
            <img src="/images/general/logo.png" alt={dict.site.name} className="h-10 w-auto" />
            <span className={`text-xl font-bold bg-gradient-to-r from-primary to-primary-light bg-clip-text text-transparent ${isRTL ? 'font-heading-ar' : 'font-heading-en'}`}>
              {dict.site.shortName}
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-8">
            {navKeys.map((key) => (
              <button
                key={key}
                onClick={() => scrollTo(key === 'home' ? 'hero' : key)}
                className={`text-sm font-medium transition-colors hover:text-primary-light ${
                  scrolled ? 'text-brown' : 'text-white'
                }`}
              >
                {dict.nav[key]}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href={lang === 'ar' ? '/en' : '/ar'}
              className={`text-sm font-medium px-3 py-1.5 rounded-full border transition-all ${
                scrolled
                  ? 'border-primary text-primary hover:bg-primary hover:text-white'
                  : 'border-white/70 text-white/70 hover:border-white hover:text-white'
              }`}
            >
              {dict.langSwitch}
            </Link>

            <div className="hidden sm:block">
              <IconFillButton onClick={() => scrollTo('appointment')} variant={scrolled ? 'primary' : 'outline'} className="text-xs px-4 py-2">
                {dict.nav.bookNow}
              </IconFillButton>
            </div>

            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className={`lg:hidden p-2 ${scrolled ? 'text-brown' : 'text-white'}`}
              aria-label="Toggle menu"
            >
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                {mobileOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-cream border-t border-primary/10 overflow-hidden"
          >
            <div className="px-4 py-6 space-y-4">
              {navKeys.map((key) => (
                <button
                  key={key}
                  onClick={() => scrollTo(key === 'home' ? 'hero' : key)}
                  className="block w-full text-right text-brown font-medium py-2 hover:text-primary-light transition-colors"
                >
                  {dict.nav[key]}
                </button>
              ))}
              <IconFillButton onClick={() => scrollTo('appointment')} variant="primary" className="w-full justify-center">
                {dict.nav.bookNow}
              </IconFillButton>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
