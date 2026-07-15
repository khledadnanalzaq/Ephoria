'use client'

import { motion } from 'framer-motion'

interface Props {
  dict: any
  lang: string
}

const icons = [
  <svg key="skin" className="w-10 h-10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 2a5 5 0 0 1 5 5c0 1.5-.5 2.5-1.5 3.5L12 14l-3.5-3.5C7.5 9.5 7 8.5 7 7a5 5 0 0 1 5-5z"/>
    <path d="M12 14v8"/>
    <path d="M9 22h6"/>
  </svg>,
  <svg key="derma" className="w-10 h-10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="8" r="5"/>
    <path d="M3 21v-2a7 7 0 0 1 7-7h4a7 7 0 0 1 7 7v2"/>
    <line x1="7" y1="3" x2="5" y2="5"/>
    <line x1="17" y1="3" x2="19" y2="5"/>
  </svg>,
  <svg key="laser" className="w-10 h-10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="1" y1="23" x2="23" y2="1"/>
    <circle cx="12" cy="12" r="3"/>
    <path d="M12 5V3"/>
    <path d="M12 21v-2"/>
    <path d="M5 12H3"/>
    <path d="M21 12h-2"/>
  </svg>,
]

export default function Services({ dict, lang }: Props) {
  const isRTL = lang === 'ar'

  return (
    <section id="services" className="py-24 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className={`text-3xl sm:text-4xl font-bold text-brown mb-4 ${isRTL ? 'font-heading-ar' : 'font-heading-en'}`}>
            {dict.services.title}
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-primary-light rounded-full mx-auto mb-4" />
          <p className={`text-brown-light text-lg max-w-2xl mx-auto ${isRTL ? '' : ''}`}>
            {dict.services.subtitle}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {dict.services.items.map((item: any, i: number) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="group relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden cursor-pointer border border-primary/5 card-sheen"
            >
              <span className="absolute inset-0 overflow-hidden rounded-2xl">
                <span className="absolute bottom-0 left-0 right-0 w-full h-0 bg-gradient-to-t from-primary-dark via-primary to-primary-light transition-all duration-[900ms] ease-out group-hover:h-full" />
              </span>

              <div className="relative z-10">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary/10 to-primary-light/10 flex items-center justify-center text-primary-light group-hover:text-white transition-colors duration-500 mb-6">
                  {icons[i]}
                </div>

                <h3 className={`text-xl font-bold text-brown group-hover:text-white transition-colors duration-500 mb-3 ${isRTL ? 'font-heading-ar' : 'font-heading-en'}`}>
                  {item.title}
                </h3>

                <p className="text-brown-light group-hover:text-white/80 transition-colors duration-500 leading-relaxed">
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
