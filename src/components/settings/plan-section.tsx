"use client"

import { motion } from "framer-motion"
import { Sparkles, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { formatarMoeda, formatarNumero } from "@/lib/formatters"

const usos = [
  { label: "Leads qualificados pela IA", usado: 1284, total: 2000 },
  { label: "Respostas geradas", usado: 842, total: 1500 },
  { label: "Integrações ativas", usado: 4, total: 10 },
]

const features = [
  "Leads ilimitados",
  "IA dedicada — GPT-5 incluso",
  "Integrações com CRM e WhatsApp",
  "Relatórios em tempo real",
  "Suporte prioritário",
]

export function PlanSection() {
  return (
    <div className="space-y-5">
      <div className="relative overflow-hidden rounded-2xl border border-indigo-400/25 bg-gradient-to-br from-indigo-500/[0.08] to-indigo-500/[0.02] p-6 backdrop-blur-md">
        <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-indigo-500/20 blur-3xl" />
        <div className="relative flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full border border-indigo-400/30 bg-indigo-500/10 px-2 py-0.5 text-[11px] font-medium text-indigo-300">
              <Sparkles className="h-3 w-3" /> Plano atual
            </div>
            <h2 className="mt-2 text-[22px] font-semibold text-foreground">LeadFlow Pro</h2>
            <p className="mt-0.5 text-[12.5px] text-muted-foreground">
              Cobrança mensal — próxima fatura em 05/05/2026
            </p>
          </div>
          <div className="text-right">
            <div className="font-mono text-[28px] font-semibold text-foreground">{formatarMoeda(497)}</div>
            <div className="text-[11px] text-muted-foreground">/mês</div>
          </div>
        </div>

        <ul className="relative mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
          {features.map((f) => (
            <li key={f} className="flex items-center gap-2 text-[12.5px] text-foreground/90">
              <span className="flex h-4 w-4 items-center justify-center rounded-full bg-indigo-500/15 text-indigo-300">
                <Check className="h-2.5 w-2.5" strokeWidth={3.5} />
              </span>
              {f}
            </li>
          ))}
        </ul>

        <div className="relative mt-6 flex gap-2">
          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            <Button className="h-9 bg-indigo-500 text-white hover:bg-indigo-400 glow-brand">
              Upgrade para Scale
            </Button>
          </motion.div>
          <Button variant="outline" className="h-9 border-white/[0.08] bg-white/[0.02] hover:bg-white/[0.05]">
            Ver faturas
          </Button>
        </div>
      </div>

      <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-6 backdrop-blur-md">
        <h3 className="text-[14px] font-semibold text-foreground">Uso do mês</h3>
        <p className="mt-0.5 text-[12px] text-muted-foreground">Ciclo atual: 23/04 — 22/05</p>

        <ul className="mt-5 space-y-4">
          {usos.map((u, i) => {
            const pct = Math.round((u.usado / u.total) * 100)
            return (
              <li key={u.label}>
                <div className="mb-1 flex items-center justify-between text-[12.5px]">
                  <span className="text-foreground">{u.label}</span>
                  <span className="font-mono text-muted-foreground">
                    {formatarNumero(u.usado)} / {formatarNumero(u.total)}
                  </span>
                </div>
                <div className="h-1.5 overflow-hidden rounded-full bg-white/[0.06]">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${pct}%` }}
                    transition={{ duration: 1, delay: 0.15 * i, ease: [0.25, 0.46, 0.45, 0.94] }}
                    className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-indigo-400"
                  />
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </div>
  )
}
