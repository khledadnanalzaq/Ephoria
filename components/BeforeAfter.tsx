'use client'

import { useState, useRef, useCallback, useEffect } from 'react'
import { motion } from 'framer-motion'

interface Props {
  dict: any
  lang: string
}

function SliderCard({ title, beforeImg, afterImg, isRTL, labels }: { title: string; beforeImg: string; afterImg: string; isRTL: boolean; labels: { before: string; after: string } }) {
  const [position, setPosition] = useState(50)
  const [isDragging, setIsDragging] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  const getPosition = useCallback((clientX: number) => {
    if (!containerRef.current) return 50
    const rect = containerRef.current.getBoundingClientRect()
    const x = clientX - rect.left
    return Math.max(0, Math.min(100, (x / rect.width) * 100))
  }, [])

  const handleStart = useCallback((clientX: number) => {
    setIsDragging(true)
    setPosition(getPosition(clientX))
  }, [getPosition])

  const handleMouseDown = (e: React.MouseEvent) => {
    e.preventDefault()
    handleStart(e.clientX)
  }

  const handleTouchStart = (e: React.TouchEvent) => {
    handleStart(e.touches[0].clientX)
  }

  useEffect(() => {
    if (!isDragging) return

    const onMouseMove = (e: MouseEvent) => setPosition(getPosition(e.clientX))
    const onTouchMove = (e: TouchEvent) => setPosition(getPosition(e.touches[0].clientX))
    const onEnd = () => setIsDragging(false)

    window.addEventListener('mousemove', onMouseMove)
    window.addEventListener('touchmove', onTouchMove, { passive: true })
    window.addEventListener('mouseup', onEnd)
    window.addEventListener('touchend', onEnd)

    return () => {
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('touchmove', onTouchMove)
      window.removeEventListener('mouseup', onEnd)
      window.removeEventListener('touchend', onEnd)
    }
  }, [isDragging, getPosition])

  return (
    <div className="bg-dark-card rounded-2xl overflow-hidden border border-dark-border shadow-2xl card-sheen">
      <div className="p-5 text-center border-b border-dark-border">
        <h3 className="text-xl font-bold text-primary-light">{title}</h3>
      </div>
      <div
        ref={containerRef}
        className="relative aspect-[4/3] cursor-ew-resize select-none"
        onMouseDown={handleMouseDown}
        onTouchStart={handleTouchStart}
      >
        <img src={afterImg} alt={labels.after} className="absolute inset-0 w-full h-full object-cover" draggable={false} />

        <img
          src={beforeImg}
          alt={labels.before}
          className="absolute inset-0 w-full h-full object-cover"
          style={{ clipPath: isRTL ? `inset(0 0 0 ${position}%)` : `inset(0 ${100 - position}% 0 0)` }}
          draggable={false}
        />

        <div className="absolute top-0 bottom-0 w-0.5 bg-primary-light z-10" style={{ left: `${position}%` }}>
          <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-11 h-11 bg-primary-light rounded-full shadow-lg flex items-center justify-center ${isDragging ? '' : 'slider-handle-pulse'}`}>
            <svg className="w-5 h-5 text-dark-card" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M8 4l-6 8 6 8" />
              <path d="M16 4l6 8-6 8" />
            </svg>
          </div>
        </div>

        {isRTL ? (
          <>
            <div className="absolute top-3 right-3 bg-primary-light/90 text-dark-card px-3 py-1 rounded-full text-xs font-bold backdrop-blur-sm z-20">{labels.before}</div>
            <div className="absolute top-3 left-3 bg-dark-card/80 text-primary-light px-3 py-1 rounded-full text-xs font-bold border border-primary-light/50 backdrop-blur-sm z-20">{labels.after}</div>
          </>
        ) : (
          <>
            <div className="absolute top-3 left-3 bg-primary-light/90 text-dark-card px-3 py-1 rounded-full text-xs font-bold backdrop-blur-sm z-20">{labels.before}</div>
            <div className="absolute top-3 right-3 bg-dark-card/80 text-primary-light px-3 py-1 rounded-full text-xs font-bold border border-primary-light/50 backdrop-blur-sm z-20">{labels.after}</div>
          </>
        )}
      </div>
    </div>
  )
}

export default function BeforeAfter({ dict, lang }: Props) {
  const isRTL = lang === 'ar'

  return (
    <section id="before-after" className="py-24 bg-dark-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className={`text-3xl sm:text-4xl font-bold text-primary-light mb-4 ${isRTL ? 'font-heading-ar' : 'font-heading-en'}`}>
            {dict.beforeAfter.title}
          </h2>
          <p className="text-text-muted text-lg max-w-2xl mx-auto">
            {dict.beforeAfter.subtitle}
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-primary-light rounded-full mx-auto mt-6" />
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {dict.beforeAfter.cases.map((c: any, i: number) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
            >
              <SliderCard
                title={c.title}
                beforeImg={c.before}
                afterImg={c.after}
                isRTL={isRTL}
                labels={dict.beforeAfter.labels}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
