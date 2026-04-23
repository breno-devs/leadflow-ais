"use client"

import { motion } from "framer-motion"
import { useCounter } from "@/hooks/use-counter"

function colorFor(score: number) {
  if (score >= 80) return "#22C55E"
  if (score >= 60) return "#F59E0B"
  if (score >= 40) return "#38BDF8"
  return "#EF4444"
}

export function ScoreGauge({ score }: { score: number }) {
  const value = useCounter(score, { duration: 1100 })
  const color = colorFor(score)
  const circumference = 2 * Math.PI * 28
  const offset = circumference - (score / 100) * circumference

  return (
    <div className="relative inline-flex h-[76px] w-[76px] items-center justify-center">
      <svg viewBox="0 0 64 64" className="-rotate-90">
        <circle cx="32" cy="32" r="28" stroke="rgba(255,255,255,0.06)" strokeWidth="5" fill="none" />
        <motion.circle
          cx="32"
          cy="32"
          r="28"
          stroke={color}
          strokeWidth="5"
          strokeLinecap="round"
          fill="none"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1.1, ease: [0.25, 0.46, 0.45, 0.94] }}
          style={{ filter: `drop-shadow(0 0 6px ${color}66)` }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-mono text-[18px] font-semibold tabular-nums text-foreground leading-none">{value}</span>
        <span className="text-[9px] text-muted-foreground">/100</span>
      </div>
    </div>
  )
}
