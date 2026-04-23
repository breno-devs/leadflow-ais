"use client"

import { useEffect, useRef, useState } from "react"

interface UseCounterOptions {
  duration?: number
  decimals?: number
  enabled?: boolean
}

export function useCounter(target: number, { duration = 1200, decimals = 0, enabled = true }: UseCounterOptions = {}) {
  const [value, setValue] = useState(0)
  const rafRef = useRef<number | null>(null)

  useEffect(() => {
    if (!enabled) {
      setValue(target)
      return
    }
    const start = performance.now()
    const initial = 0

    const tick = (now: number) => {
      const elapsed = now - start
      const progress = Math.min(elapsed / duration, 1)
      // easeOutExpo
      const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress)
      const current = initial + (target - initial) * eased
      setValue(decimals > 0 ? Number.parseFloat(current.toFixed(decimals)) : Math.round(current))
      if (progress < 1) {
        rafRef.current = requestAnimationFrame(tick)
      }
    }

    rafRef.current = requestAnimationFrame(tick)
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [target, duration, decimals, enabled])

  return value
}
