'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'

interface Props {
  dict: any
  lang: string
}

export default function Footer({ dict, lang }: Props) {
  const isRTL = lang === 'ar'

  const scrollTo = (id: string) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer className="bg-dark-card border-t border-dark-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className={isRTL ? 'text-right' : ''}
          >
            <div className="flex items-center gap-2 mb-4">
              <img src="/images/general/logo.png" alt={dict.site.name} className="h-10 w-auto" />
              <span className={`text-xl font-bold bg-gradient-to-r from-primary to-primary-light bg-clip-text text-transparent ${isRTL ? 'font-heading-ar' : 'font-heading-en'}`}>
                {dict.site.shortName}
              </span>
            </div>
            <p className="text-text-muted text-sm leading-relaxed">
              {dict.footer.description}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className={isRTL ? 'text-right' : ''}
          >
            <h3 className={`text-white font-bold mb-4 ${isRTL ? 'font-heading-ar' : ''}`}>{dict.footer.quickLinks}</h3>
            <ul className="space-y-3">
              {[
                { key: 'hero', label: dict.nav.home },
                { key: 'services', label: dict.nav.services },
                { key: 'before-after', label: dict.nav.beforeAfter },
                { key: 'about', label: dict.nav.about },
                { key: 'appointment', label: dict.nav.contact },
              ].map((link) => (
                <li key={link.key}>
                  <button
                    onClick={() => scrollTo(link.key)}
                    className="text-text-muted hover:text-primary-light transition-colors text-sm"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className={isRTL ? 'text-right' : ''}
          >
            <h3 className={`text-white font-bold mb-4 ${isRTL ? 'font-heading-ar' : ''}`}>{dict.footer.contactInfo}</h3>
            <ul className="space-y-3 text-text-muted text-sm">
              <li className="flex items-center gap-2">
                <svg className="w-4 h-4 text-primary-light shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                {dict.location.address}
              </li>
              <li className="flex items-center gap-2">
                <svg className="w-4 h-4 text-primary-light shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                +966 5X XXX XXXX
              </li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className={isRTL ? 'text-right' : ''}
          >
            <h3 className={`text-white font-bold mb-4 ${isRTL ? 'font-heading-ar' : ''}`}>{dict.footer.followUs}</h3>
            <div className="flex gap-3">
              {[
                { name: 'Instagram', icon: <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8z" fill="none" stroke="currentColor" strokeWidth="2"/><circle cx="17.5" cy="6.5" r="1.5" fill="currentColor"/></svg> },
                { name: 'TikTok', icon: <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M16.26 2.18c.38 2.02 1.57 3.28 3.62 3.46v3.75c-1.25.22-2.38-.04-3.6-.74v5.97c0 4.81-4.94 7.9-8.52 5.1-2.72-2.14-2.66-6.78.14-8.79 1.57-1.13 3.44-1.36 5.28-.86v3.84c-1.06-.33-2.07-.16-2.82.44-1.3 1.04-1.19 3.37.26 4.23.91.55 2.1.47 2.95-.16.62-.46.95-1.1.95-1.9V2.27l.01-.01h3.73v.01z"/></svg> },
              ].map((social) => (
                <a
                  key={social.name}
                  href="#"
                  className="group relative w-12 h-12 rounded-full border border-dark-border flex items-center justify-center text-text-muted hover:text-dark-card transition-all duration-500 overflow-hidden"
                  aria-label={social.name}
                >
                  <span className="absolute inset-0 w-full h-full">
                    <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-0 h-0 bg-gradient-to-br from-primary to-primary-light rounded-full transition-all duration-500 group-hover:scale-[2.5]" />
                  </span>
                  <span className="relative z-10">{social.icon}</span>
                </a>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      <div className="border-t border-dark-border py-6">
        <p className="text-center text-text-muted text-sm">
          © {new Date().getFullYear()} {dict.site.name}. {isRTL ? 'جميع الحقوق محفوظة' : 'All rights reserved.'}
        </p>
      </div>
    </footer>
  )
}
