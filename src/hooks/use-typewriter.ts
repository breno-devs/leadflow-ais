"use client"

import { useEffect, useState } from "react"

export function useTypewriter(text: string, speed = 18, enabled = true) {
  const [display, setDisplay] = useState("")
  const [done, setDone] = useState(false)

  useEffect(() => {
    if (!enabled) {
      setDisplay("")
      setDone(false)
      return
    }
    setDisplay("")
    setDone(false)
    let i = 0
    const id = setInterval(() => {
      i++
      setDisplay(text.slice(0, i))
      if (i >= text.length) {
        clearInterval(id)
        setDone(true)
      }
    }, speed)
    return () => clearInterval(id)
  }, [text, speed, enabled])

  return { display, done }
}
