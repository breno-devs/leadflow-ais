"use client"

import { motion } from "framer-motion"
import { ArrowDown, ArrowUp, CheckCircle, DollarSign, TrendingUp, Users } from "lucide-react"
import type { LucideIcon } from "lucide-react"
import { CounterNumber } from "@/components/animations/counter-number"
import { StaggerItem } from "@/components/animations/stagger"
import type { Metrica } from "@/lib/types"
import { cn } from "@/lib/utils"

const iconMap: Record<Metrica["tipo"], LucideIcon> = {
  leads: Users,
  convertidos: CheckCircle,
  conversao: TrendingUp,
  receita: DollarSign,
}

const colorMap: Record<Metrica["tipo"], string> = {
  leads: "text-indigo-300 bg-indigo-500/15 border-indigo-400/30",
  convertidos: "text-[#86EFAC] bg-[#22C55E]/12 border-[#22C55E]/30",
  conversao: "text-[#7DD3FC] bg-[#38BDF8]/12 border-[#38BDF8]/30",
  receita: "text-[#FCD34D] bg-[#F59E0B]/12 border-[#F59E0B]/30",
}

export function MetricCard({ metrica, index }: { metrica: Metrica; index: number }) {
  const Icon = iconMap[metrica.tipo]
  const iconClasses = colorMap[metrica.tipo]
  const positivo = metrica.delta >= 0
  const decimals = metrica.tipo === "conversao" ? 1 : 0

  return (
    <StaggerItem>
      <motion.div
        whileHover={{ y: -3, boxShadow: "0 12px 40px rgba(99,102,241,0.15)" }}
        transition={{ type: "spring", stiffness: 260, damping: 22 }}
        className="group relative overflow-hidden rounded-2xl border border-white/[0.06] bg-white/[0.02] p-5 backdrop-blur-md"
      >
        <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
          <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-indigo-500/10 blur-3xl" />
        </div>

        <div className="relative flex items-start justify-between">
          <div>
            <div className="text-[12px] font-medium text-muted-foreground">{metrica.label}</div>
            <div className="mt-2 font-mono text-[28px] font-semibold tracking-tight text-foreground">
              <CounterNumber
                value={metrica.valor}
                decimals={decimals}
                prefix={metrica.prefixo}
                suffix={metrica.sufixo}
              />
            </div>
          </div>
          <div
            className={cn(
              "flex h-9 w-9 items-center justify-center rounded-lg border",
              iconClasses,
            )}
          >
            <Icon className="h-4 w-4" />
          </div>
        </div>

        <div className="relative mt-3 flex items-center gap-2">
          <motion.span
            initial={{ opacity: 0, x: -4 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 + index * 0.08 }}
            className={cn(
              "inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[11px] font-medium",
              positivo ? "bg-[#22C55E]/10 text-[#86EFAC]" : "bg-[#EF4444]/10 text-[#FCA5A5]",
            )}
          >
            {positivo ? <ArrowUp className="h-3 w-3" /> : <ArrowDown className="h-3 w-3" />}
            {Math.abs(metrica.delta).toFixed(1)}%
          </motion.span>
          <span className="text-[11px] text-muted-foreground">vs mês anterior</span>
        </div>
      </motion.div>
    </StaggerItem>
  )
}
