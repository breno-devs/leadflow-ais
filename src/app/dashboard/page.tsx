"use client"

import { motion } from "framer-motion"
import { Download, Sparkles } from "lucide-react"
import { PageTransition } from "@/components/animations/page-transition"
import { Stagger } from "@/components/animations/stagger"
import { MetricCard } from "@/components/dashboard/metric-card"
import { RevenueChart } from "@/components/dashboard/revenue-chart"
import { ActivityFeed } from "@/components/dashboard/activity-feed"
import { metricas } from "@/lib/mock/dashboard"
import { Button } from "@/components/ui/button"

export default function DashboardPage() {
  return (
    <PageTransition className="mx-auto max-w-[1400px] space-y-6">
      {/* Hero */}
      <div className="flex flex-col gap-4 md:flex-row md:flex-wrap md:items-end md:justify-between">
        <div className="min-w-0">
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-2 rounded-full border border-indigo-400/25 bg-indigo-500/10 px-2.5 py-1 text-[11px] font-medium text-indigo-300"
          >
            <Sparkles className="h-3 w-3" /> IA ativa — 14 leads qualificados hoje
          </motion.div>
          <h1 className="mt-3 text-balance text-[24px] font-semibold tracking-tight text-gradient sm:text-[28px]">
            Bom dia, Marina
          </h1>
          <p className="mt-1 text-[13px] text-muted-foreground sm:text-[13.5px]">
            Você está 21% acima da meta do mês. Continue assim.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Button
            variant="outline"
            className="h-9 flex-1 border-white/[0.08] bg-white/[0.02] text-[12.5px] transition-colors hover:bg-white/[0.05] sm:flex-none"
          >
            <Download className="mr-1.5 h-3.5 w-3.5" />
            <span className="hidden sm:inline">Exportar relatório</span>
            <span className="sm:hidden">Exportar</span>
          </Button>
          <Button className="h-9 flex-1 bg-indigo-500 text-[12.5px] text-white transition-colors hover:bg-indigo-400 glow-brand sm:flex-none">
            <Sparkles className="mr-1.5 h-3.5 w-3.5" /> Gerar insights
          </Button>
        </div>
      </div>

      {/* Metrics */}
      <Stagger className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {metricas.map((m, i) => (
          <MetricCard key={m.label} metrica={m} index={i} />
        ))}
      </Stagger>

      {/* Chart + Activity */}
      <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <RevenueChart />
        </div>
        <div className="xl:col-span-1">
          <ActivityFeed />
        </div>
      </div>
    </PageTransition>
  )
}
