'use client'

import { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import IconFillButton from './IconFillButton'
import { addAppointment } from '@/lib/appointments'

interface Props {
  dict: any
  lang: string
}

const serviceMap: Record<string, string> = {
  skin: 'بشرة',
  dermatology: 'جلدية وتجميل',
  laser: 'ليزر',
}

export default function AppointmentCTA({ dict, lang }: Props) {
  const isRTL = lang === 'ar'
  const [submitted, setSubmitted] = useState(false)
  const formRef = useRef<HTMLFormElement>(null)

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)

    addAppointment({
      name: data.get('name') as string,
      phone: data.get('phone') as string,
      service: serviceMap[data.get('service') as string] || (data.get('service') as string),
    })

    setSubmitted(true)
    form.reset()
    setTimeout(() => setSubmitted(false), 5000)
  }

  return (
    <section id="appointment" className="relative py-24 overflow-hidden">
      <div className="absolute inset-0">
        <img src="/images/general/hero-bg.png" alt="" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-dark-card/90 via-dark-card/70 to-dark-card/80" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mx-auto"
        >
          <div className={`text-center mb-10 ${isRTL ? 'text-right' : 'text-left'}`}>
            <h2 className={`text-3xl sm:text-4xl font-bold text-primary-light mb-4 ${isRTL ? 'font-heading-ar' : 'font-heading-en'}`}>
              {dict.appointment.title}
            </h2>
            <p className="text-text-muted text-lg">{dict.appointment.subtitle}</p>
          </div>

          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-dark-card/60 backdrop-blur-md border border-primary-light/30 rounded-2xl p-12 text-center"
            >
              <svg className="w-16 h-16 text-primary-light mx-auto mb-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                <polyline points="22 4 12 14.01 9 11.01"/>
              </svg>
              <p className="text-primary-light text-xl font-bold">{dict.appointment.success}</p>
            </motion.div>
          ) : (
            <form ref={formRef} onSubmit={handleSubmit} className="bg-dark-card/60 backdrop-blur-md border border-dark-border rounded-2xl p-8 sm:p-12 space-y-6">
              <div>
                <label className={`block text-white font-medium mb-2 ${isRTL ? 'text-right' : ''}`}>{dict.appointment.name}</label>
                <input
                  type="text"
                  name="name"
                  required
                  className="w-full px-4 py-3 rounded-xl bg-dark-card border border-dark-border text-white placeholder-text-muted focus:outline-none focus:border-primary-light transition-colors"
                  placeholder={dict.appointment.name}
                />
              </div>

              <div>
                <label className={`block text-white font-medium mb-2 ${isRTL ? 'text-right' : ''}`}>{dict.appointment.phone}</label>
                <input
                  type="tel"
                  name="phone"
                  required
                  className="w-full px-4 py-3 rounded-xl bg-dark-card border border-dark-border text-white placeholder-text-muted focus:outline-none focus:border-primary-light transition-colors"
                  placeholder="05XXXXXXXX"
                />
              </div>

              <div>
                <label className={`block text-white font-medium mb-2 ${isRTL ? 'text-right' : ''}`}>{dict.appointment.service}</label>
                <select
                  name="service"
                  required
                  className="w-full px-4 py-3 rounded-xl bg-dark-card border border-dark-border text-white placeholder-text-muted focus:outline-none focus:border-primary-light transition-colors"
                  defaultValue=""
                >
                  <option value="" disabled>{dict.appointment.servicePlaceholder}</option>
                  <option value="skin">{dict.appointment.services.skin}</option>
                  <option value="dermatology">{dict.appointment.services.dermatology}</option>
                  <option value="laser">{dict.appointment.services.laser}</option>
                </select>
              </div>

              <IconFillButton type="submit" variant="primary" className="w-full justify-center text-lg py-4">
                {dict.appointment.submit}
              </IconFillButton>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  )
}
