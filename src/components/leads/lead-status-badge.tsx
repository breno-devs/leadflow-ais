"use client"

import { motion } from "framer-motion"
import { cn } from "@/lib/utils"
import type { LeadStatus } from "@/lib/types"

interface LeadStatusBadgeProps {
  status: LeadStatus
  className?: string
  animated?: boolean
}

const config: Record<LeadStatus, { label: string; color: string; dot: string; bg: string; border: string }> = {
  novo: {
    label: "Novo",
    color: "text-[#7DD3FC]",
    dot: "bg-[#38BDF8]",
    bg: "bg-[#38BDF8]/10",
    border: "border-[#38BDF8]/25",
  },
  contato_feito: {
    label: "Contato feito",
    color: "text-[#FCD34D]",
    dot: "bg-[#F59E0B]",
    bg: "bg-[#F59E0B]/10",
    border: "border-[#F59E0B]/25",
  },
  fechado: {
    label: "Fechado",
    color: "text-[#86EFAC]",
    dot: "bg-[#22C55E]",
    bg: "bg-[#22C55E]/10",
    border: "border-[#22C55E]/25",
  },
  perdido: {
    label: "Perdido",
    color: "text-[#FCA5A5]",
    dot: "bg-[#EF4444]",
    bg: "bg-[#EF4444]/10",
    border: "border-[#EF4444]/25",
  },
}

export function LeadStatusBadge({ status, className, animated = true }: LeadStatusBadgeProps) {
  const c = config[status]
  const MotionSpan = animated ? motion.span : "span"
  const animProps = animated
    ? {
        initial: { opacity: 0, scale: 0.7 },
        animate: { opacity: 1, scale: 1 },
        transition: { type: "spring" as const, stiffness: 400, damping: 22 },
      }
    : {}

  return (
    <MotionSpan
      {...animProps}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-[11px] font-medium",
        c.bg,
        c.border,
        c.color,
        className,
      )}
    >
      <span className={cn("h-1.5 w-1.5 rounded-full", c.dot)} />
      {c.label}
    </MotionSpan>
  )
}
