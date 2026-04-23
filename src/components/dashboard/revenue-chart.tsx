"use client"

import { useMemo, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"
import { cn } from "@/lib/utils"
import { graficoLeads30d, graficoLeads7d, graficoLeads90d } from "@/lib/mock/dashboard"
import type { PontoGrafico } from "@/lib/types"
import { formatarNumero } from "@/lib/formatters"

type Periodo = "7d" | "30d" | "90d"

const periodos: { id: Periodo; label: string }[] = [
  { id: "7d", label: "7 dias" },
  { id: "30d", label: "30 dias" },
  { id: "90d", label: "90 dias" },
]

const dataMap: Record<Periodo, PontoGrafico[]> = {
  "7d": graficoLeads7d,
  "30d": graficoLeads30d,
  "90d": graficoLeads90d,
}

function ChartTooltip({ active, payload, label }: { active?: boolean; payload?: any[]; label?: string }) {
  if (!active || !payload?.length) return null
  return (
    <div className="rounded-lg border border-white/[0.08] bg-[#0F1117]/95 p-3 text-[12px] backdrop-blur-md shadow-[0_8px_40px_rgba(0,0,0,0.4)]">
      <div className="mb-1.5 font-mono text-[11px] text-muted-foreground">{label}</div>
      {payload.map((p) => (
        <div key={p.dataKey} className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full" style={{ backgroundColor: p.color }} />
          <span className="text-muted-foreground">{p.dataKey === "leads" ? "Leads" : "Convertidos"}</span>
          <span className="ml-auto font-mono font-medium text-foreground">{formatarNumero(p.value)}</span>
        </div>
      ))}
    </div>
  )
}

export function RevenueChart() {
  const [periodo, setPeriodo] = useState<Periodo>("30d")
  const data = useMemo(() => dataMap[periodo], [periodo])

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3, duration: 0.5 }}
      className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-4 backdrop-blur-md sm:p-5"
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 sm:mb-5">
        <div className="min-w-0">
          <h3 className="text-[14px] font-semibold text-foreground sm:text-[15px]">
            Leads ao longo do tempo
          </h3>
          <p className="text-[11.5px] text-muted-foreground sm:text-[12px]">
            Captura e conversão por dia
          </p>
        </div>
        <div className="inline-flex rounded-lg border border-white/[0.06] bg-white/[0.02] p-0.5">
          {periodos.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setPeriodo(p.id)}
              className={cn(
                "relative rounded-md px-3 py-1 text-[12px] font-medium transition-colors",
                periodo === p.id ? "text-foreground" : "text-muted-foreground hover:text-foreground",
              )}
            >
              {periodo === p.id && (
                <motion.span
                  layoutId="period-pill"
                  className="absolute inset-0 rounded-md bg-white/[0.06] ring-1 ring-inset ring-white/[0.08]"
                  transition={{ type: "spring", stiffness: 400, damping: 32 }}
                />
              )}
              <span className="relative">{p.label}</span>
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={periodo}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="h-[220px] w-full sm:h-[260px] md:h-[280px]"
        >
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 10, right: 8, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="fill-leads" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#6366F1" stopOpacity={0.5} />
                  <stop offset="100%" stopColor="#6366F1" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="fill-conv" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#22C55E" stopOpacity={0.35} />
                  <stop offset="100%" stopColor="#22C55E" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke="rgba(255,255,255,0.04)" vertical={false} />
              <XAxis
                dataKey="dia"
                tickLine={false}
                axisLine={false}
                tick={{ fill: "#64748B", fontSize: 11, fontFamily: "var(--font-geist-mono)" }}
                minTickGap={24}
              />
              <YAxis
                tickLine={false}
                axisLine={false}
                tick={{ fill: "#64748B", fontSize: 11, fontFamily: "var(--font-geist-mono)" }}
                width={36}
              />
              <Tooltip content={<ChartTooltip />} cursor={{ stroke: "rgba(99,102,241,0.35)", strokeDasharray: 4 }} />
              <Area
                type="monotone"
                dataKey="leads"
                stroke="#6366F1"
                strokeWidth={2}
                fill="url(#fill-leads)"
                animationDuration={900}
              />
              <Area
                type="monotone"
                dataKey="convertidos"
                stroke="#22C55E"
                strokeWidth={2}
                fill="url(#fill-conv)"
                animationDuration={1100}
              />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>
      </AnimatePresence>

      <div className="mt-4 flex flex-wrap items-center gap-4 text-[12px]">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-indigo-500" />
          <span className="text-muted-foreground">Leads capturados</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-[#22C55E]" />
          <span className="text-muted-foreground">Leads convertidos</span>
        </div>
      </div>
    </motion.div>
  )
}
