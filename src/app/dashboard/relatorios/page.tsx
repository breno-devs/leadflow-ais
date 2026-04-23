"use client"

import { motion } from "framer-motion"
import { PageTransition } from "@/components/animations/page-transition"
import { RevenueChart } from "@/components/dashboard/revenue-chart"
import { OrigemChart } from "@/components/relatorios/origem-chart"
import { StatusBreakdown } from "@/components/relatorios/status-breakdown"
import { MetricCard } from "@/components/dashboard/metric-card"
import { Stagger } from "@/components/animations/stagger"
import { leads } from "@/lib/mock/leads"
import { formatarMoeda } from "@/lib/formatters"
import type { Metrica } from "@/lib/types"

export default function RelatoriosPage() {
  const fechados = leads.filter((l) => l.status === "fechado")
  const receita = fechados.reduce((acc, l) => acc + (l.valorEstimado ?? 0), 0)
  const ticket = fechados.length ? receita / fechados.length : 0
  const taxaConversao = leads.length ? (fechados.length / leads.length) * 100 : 0

  const cards: Metrica[] = [
    { label: "Receita no período", valor: receita, prefixo: "R$ ", delta: 18.4, tipo: "receita" },
    { label: "Ticket médio", valor: Math.round(ticket), prefixo: "R$ ", delta: 6.2, tipo: "leads" },
    { label: "Taxa de conversão", valor: taxaConversao, sufixo: "%", delta: 2.8, tipo: "conversao" },
    { label: "Contratos fechados", valor: fechados.length, delta: 11.5, tipo: "convertidos" },
  ]

  return (
    <PageTransition className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <h1 className="text-[22px] font-semibold tracking-tight text-gradient sm:text-[26px]">
          Relatórios
        </h1>
        <p className="mt-1 text-[13px] text-muted-foreground">
          Performance consolidada da operação de leads no período.
        </p>
      </motion.div>

      <Stagger className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((m, i) => (
          <MetricCard key={m.label} metrica={m} index={i} />
        ))}
      </Stagger>

      <RevenueChart />

      <div className="grid gap-5 lg:grid-cols-2">
        <OrigemChart />
        <StatusBreakdown />
      </div>

      <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-5 backdrop-blur-md">
        <h3 className="text-[15px] font-semibold text-foreground">Destaques de receita</h3>
        <p className="mb-4 text-[12px] text-muted-foreground">Top 5 contratos fechados no mês</p>
        <ul className="divide-y divide-white/[0.05]">
          {fechados
            .slice()
            .sort((a, b) => (b.valorEstimado ?? 0) - (a.valorEstimado ?? 0))
            .slice(0, 5)
            .map((l, i) => (
              <motion.li
                key={l.id}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.06 + 0.2 }}
                className="flex items-center justify-between py-3 text-[13px]"
              >
                <div>
                  <div className="font-medium text-foreground">{l.nome}</div>
                  <div className="text-[11.5px] text-muted-foreground">{l.empresa}</div>
                </div>
                <div className="font-mono text-[13.5px] font-semibold text-[#86EFAC]">
                  {formatarMoeda(l.valorEstimado ?? 0)}
                </div>
              </motion.li>
            ))}
        </ul>
      </div>
    </PageTransition>
  )
}
