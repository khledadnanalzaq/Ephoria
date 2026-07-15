'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import CountUp from './CountUp'
import MouseParallax from './MouseParallax'

interface Props {
  dict: any
  lang: string
}

export default function About({ dict, lang }: Props) {
  const isRTL = lang === 'ar'
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="about" className="py-24 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: isRTL ? 50 : -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className={isRTL ? 'order-last' : 'order-first'}
          >
            <h2 className={`text-3xl sm:text-4xl font-bold text-brown mb-6 ${isRTL ? 'font-heading-ar text-right' : 'font-heading-en'}`}>
              {dict.about.title}
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-primary to-primary-light rounded-full mb-6" />
            <p className={`text-brown-light text-lg leading-relaxed mb-10 ${isRTL ? 'text-right' : ''}`}>
              {dict.about.description}
            </p>

            <div ref={ref} className="grid grid-cols-3 gap-6">
              <div className="text-center">
                <div className={`text-3xl sm:text-4xl font-bold bg-gradient-to-r from-primary to-primary-light bg-clip-text text-transparent ${isRTL ? 'font-heading-ar' : 'font-heading-en'}`}>
                  <CountUp end={15} suffix="+" isInView={isInView} />
                </div>
                <div className={`text-sm text-brown-light mt-1 ${isRTL ? 'font-heading-ar' : ''}`}>{dict.about.stats.years}</div>
              </div>
              <div className="text-center">
                <div className={`text-3xl sm:text-4xl font-bold bg-gradient-to-r from-primary to-primary-light bg-clip-text text-transparent ${isRTL ? 'font-heading-ar' : 'font-heading-en'}`}>
                  <CountUp end={12000} suffix="+" isInView={isInView} />
                </div>
                <div className={`text-sm text-brown-light mt-1 ${isRTL ? 'font-heading-ar' : ''}`}>{dict.about.stats.clients}</div>
              </div>
              <div className="text-center">
                <div className={`text-3xl sm:text-4xl font-bold bg-gradient-to-r from-primary to-primary-light bg-clip-text text-transparent ${isRTL ? 'font-heading-ar' : 'font-heading-en'}`}>
                  <CountUp end={98} suffix="%" isInView={isInView} />
                </div>
                <div className={`text-sm text-brown-light mt-1 ${isRTL ? 'font-heading-ar' : ''}`}>{dict.about.stats.satisfaction}</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: isRTL ? -50 : 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <MouseParallax intensity={12}>
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <img src="/images/general/about-clinic.png" alt="عيادات إيفوريا" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-card/30 to-transparent" />
              </div>
            </MouseParallax>
            <div className="absolute -bottom-6 -left-6 w-32 h-32 border-2 border-primary-light/30 rounded-2xl -z-10" />
            <div className="absolute -top-6 -right-6 w-24 h-24 border-2 border-primary/20 rounded-2xl -z-10" />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
