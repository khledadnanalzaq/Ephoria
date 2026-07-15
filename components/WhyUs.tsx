'use client'

import { motion } from 'framer-motion'

interface Props {
  dict: any
  lang: string
}

const icons = [
  <svg key="doc" className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/>
    <circle cx="12" cy="7" r="4"/>
  </svg>,
  <svg key="tech" className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="3" width="20" height="14" rx="2" ry="2"/>
    <line x1="8" y1="21" x2="16" y2="21"/>
    <line x1="12" y1="17" x2="12" y2="21"/>
  </svg>,
  <svg key="lux" className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2z"/>
  </svg>,
  <svg key="follow" className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
  </svg>,
]

export default function WhyUs({ dict, lang }: Props) {
  const isRTL = lang === 'ar'

  return (
    <section id="why-us" className="py-24 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className={`text-3xl sm:text-4xl font-bold text-brown mb-4 ${isRTL ? 'font-heading-ar' : 'font-heading-en'}`}>
            {dict.whyUs.title}
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-primary-light rounded-full mx-auto" />
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {dict.whyUs.items.map((item: any, i: number) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-500 overflow-hidden border border-primary/5 card-sheen"
            >
              <span className="absolute inset-0 overflow-hidden rounded-2xl">
                <span className="absolute bottom-0 left-0 right-0 w-full h-0 bg-gradient-to-t from-primary-dark via-primary to-primary-light transition-all duration-[900ms] ease-out group-hover:h-full" />
              </span>

              <div className="relative z-10">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-primary/10 to-primary-light/10 flex items-center justify-center text-primary-light group-hover:text-white transition-colors duration-500 mb-5">
                  {icons[i]}
                </div>

                <h3 className={`text-lg font-bold text-brown group-hover:text-white transition-colors duration-500 mb-2 ${isRTL ? 'font-heading-ar' : ''}`}>
                  {item.title}
                </h3>

                <p className="text-brown-light text-sm group-hover:text-white/80 transition-colors duration-500 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
