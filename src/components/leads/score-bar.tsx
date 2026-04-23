"use client"

import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

function colorFor(score: number) {
  if (score >= 80) return { bar: "bg-[#22C55E]", text: "text-[#86EFAC]" }
  if (score >= 60) return { bar: "bg-[#F59E0B]", text: "text-[#FCD34D]" }
  if (score >= 40) return { bar: "bg-[#38BDF8]", text: "text-[#7DD3FC]" }
  return { bar: "bg-[#EF4444]", text: "text-[#FCA5A5]" }
}

export function ScoreBar({ score, className }: { score: number; className?: string }) {
  const { bar, text } = colorFor(score)
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <div className="h-1.5 w-20 overflow-hidden rounded-full bg-white/[0.06]">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${score}%` }}
          transition={{ duration: 1, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.2 }}
          className={cn("h-full rounded-full", bar)}
        />
      </div>
      <span className={cn("font-mono text-[11px] font-medium tabular-nums", text)}>{score}</span>
    </div>
  )
}
