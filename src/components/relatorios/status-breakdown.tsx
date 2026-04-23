"use client"

import { motion } from "framer-motion"
import { leads } from "@/lib/mock/leads"
import type { LeadStatus } from "@/lib/types"

const rows: { id: LeadStatus; label: string; color: string }[] = [
  { id: "novo", label: "Novo", color: "bg-sky-400" },
  { id: "contato_feito", label: "Contato Feito", color: "bg-amber-400" },
  { id: "fechado", label: "Fechado", color: "bg-emerald-400" },
  { id: "perdido", label: "Perdido", color: "bg-rose-400" },
]

export function StatusBreakdown() {
  const total = leads.length
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: 0.1 }}
      className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-5 backdrop-blur-md"
    >
      <div className="mb-5">
        <h3 className="text-[15px] font-semibold text-foreground">Distribuição por status</h3>
        <p className="text-[12px] text-muted-foreground">Percentual da base total de {total} leads</p>
      </div>
      <div className="space-y-4">
        {rows.map((r, i) => {
          const count = leads.filter((l) => l.status === r.id).length
          const pct = total ? (count / total) * 100 : 0
          return (
            <div key={r.id}>
              <div className="mb-1.5 flex items-center justify-between text-[12.5px]">
                <div className="flex items-center gap-2">
                  <span className={`h-1.5 w-1.5 rounded-full ${r.color}`} />
                  <span className="text-foreground">{r.label}</span>
                </div>
                <span className="font-mono text-muted-foreground">
                  {count} <span className="text-[11px]">({pct.toFixed(0)}%)</span>
                </span>
              </div>
              <div className="relative h-1.5 overflow-hidden rounded-full bg-white/[0.04]">
                <motion.span
                  initial={{ width: 0 }}
                  animate={{ width: `${pct}%` }}
                  transition={{ duration: 1, delay: 0.2 + i * 0.08, ease: "easeOut" }}
                  className={`absolute inset-y-0 left-0 rounded-full ${r.color}`}
                />
              </div>
            </div>
          )
        })}
      </div>
    </motion.div>
  )
}
