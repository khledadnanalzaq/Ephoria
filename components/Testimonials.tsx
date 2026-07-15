'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface Props {
  dict: any
  lang: string
}

export default function Testimonials({ dict, lang }: Props) {
  const isRTL = lang === 'ar'
  const [current, setCurrent] = useState(0)
  const items = dict.testimonials.items

  const next = () => setCurrent((c) => (c + 1) % items.length)
  const prev = () => setCurrent((c) => (c - 1 + items.length) % items.length)

  return (
    <section id="testimonials" className="py-24 bg-dark-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className={`text-3xl sm:text-4xl font-bold text-primary-light mb-4 ${isRTL ? 'font-heading-ar' : 'font-heading-en'}`}>
            {dict.testimonials.title}
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-primary-light rounded-full mx-auto" />
        </motion.div>

        <div className="relative max-w-3xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: isRTL ? 100 : -100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: isRTL ? -100 : 100 }}
              transition={{ duration: 0.5 }}
              className="bg-dark-card/50 border border-dark-border rounded-2xl p-8 sm:p-12 text-center"
            >
              <svg className="w-10 h-10 text-primary-light/30 mx-auto mb-6" viewBox="0 0 24 24" fill="currentColor">
                <path d="M9.983 3v7.391c0 5.704-3.731 9.57-8.983 10.609l-.995-2.151c2.432-.917 3.995-3.638 3.995-5.849h-4v-10h9.983zm14.017 0v7.391c0 5.704-3.748 9.571-9 10.609l-.996-2.151c2.433-.917 3.996-3.638 3.996-5.849h-3.983v-10h9.983z"/>
              </svg>
              <p className={`text-lg sm:text-xl text-text-muted leading-relaxed mb-8 ${isRTL ? '' : ''}`}>
                {items[current].text}
              </p>
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-primary-light flex items-center justify-center text-dark-card font-bold text-lg mx-auto mb-3">
                {items[current].name.charAt(0)}
              </div>
              <p className="text-primary-light font-bold">{items[current].name}</p>
            </motion.div>
          </AnimatePresence>

          <div className="flex justify-center gap-4 mt-8">
            <button
              onClick={prev}
              className="w-12 h-12 rounded-full border border-primary-light/30 text-primary-light flex items-center justify-center hover:bg-primary-light hover:text-dark-card transition-all duration-300"
              aria-label="Previous"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points={isRTL ? "15 18 9 12 15 6" : "9 18 15 12 9 6"} />
              </svg>
            </button>

            <div className="flex items-center gap-2">
              {items.map((_: any, i: number) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                    i === current ? 'bg-primary-light w-8' : 'bg-primary-light/30'
                  }`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="w-12 h-12 rounded-full border border-primary-light/30 text-primary-light flex items-center justify-center hover:bg-primary-light hover:text-dark-card transition-all duration-300"
              aria-label="Next"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points={isRTL ? "9 18 15 12 9 6" : "15 18 9 12 15 6"} />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
