'use client'

import { useEffect, useRef, useState } from 'react'

interface Props {
  end: number
  suffix?: string
  isInView: boolean
}

export default function CountUp({ end, suffix = '', isInView }: Props) {
  const [count, setCount] = useState(0)
  const started = useRef(false)
  const rafId = useRef<number | undefined>(undefined)

  useEffect(() => {
    if (!isInView || started.current) return
    started.current = true

    const duration = 2000
    const startTime = performance.now()

    const animate = (now: number) => {
      const elapsed = now - startTime
      const progress = Math.min(elapsed / duration, 1)
      const easeOut = 1 - Math.pow(1 - progress, 3)
      setCount(Math.floor(easeOut * end))

      if (progress < 1) {
        rafId.current = requestAnimationFrame(animate)
      }
    }

    rafId.current = requestAnimationFrame(animate)

    return () => {
      if (rafId.current) cancelAnimationFrame(rafId.current)
    }
  }, [isInView, end])

  return <>{count}{suffix}</>
}
