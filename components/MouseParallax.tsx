'use client'

import { useRef, useEffect, useState } from 'react'

interface Props {
  children: React.ReactNode
  intensity?: number
  className?: string
}

export default function MouseParallax({ children, intensity = 15, className = '' }: Props) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [isTouchDevice, setIsTouchDevice] = useState(false)

  useEffect(() => {
    setIsTouchDevice('ontouchstart' in window || navigator.maxTouchPoints > 0)
  }, [])

  useEffect(() => {
    if (isTouchDevice) return

    const container = containerRef.current
    if (!container) return

    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect()
      const x = (e.clientX - rect.left) / rect.width - 0.5
      const y = (e.clientY - rect.top) / rect.height - 0.5

      container.style.transform = `perspective(1000px) translate3d(${-x * intensity}px, ${-y * intensity}px, 0)`
    }

    const handleMouseLeave = () => {
      container.style.transform = 'perspective(1000px) translate3d(0, 0, 0)'
      container.style.transition = 'transform 0.5s ease-out'
      setTimeout(() => { container.style.transition = '' }, 500)
    }

    container.addEventListener('mousemove', handleMouseMove)
    container.addEventListener('mouseleave', handleMouseLeave)

    return () => {
      container.removeEventListener('mousemove', handleMouseMove)
      container.removeEventListener('mouseleave', handleMouseLeave)
    }
  }, [isTouchDevice, intensity])

  return (
    <div ref={containerRef} className={`will-change-transform ${className}`} style={{ transformStyle: 'preserve-3d' }}>
      {children}
    </div>
  )
}
