"use client"

import { motion } from "framer-motion"
import { Bar, BarChart, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"
import { leads } from "@/lib/mock/leads"
import { formatarNumero } from "@/lib/formatters"

const palette = ["#6366F1", "#38BDF8", "#22C55E", "#F59E0B", "#EF4444", "#A78BFA"]

export function OrigemChart() {
  const counts = leads.reduce<Record<string, number>>((acc, l) => {
    acc[l.origem] = (acc[l.origem] ?? 0) + 1
    return acc
  }, {})
  const data = Object.entries(counts)
    .map(([origem, total]) => ({ origem, total }))
    .sort((a, b) => b.total - a.total)

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
      className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-5 backdrop-blur-md"
    >
      <div className="mb-5">
        <h3 className="text-[15px] font-semibold text-foreground">Leads por origem</h3>
        <p className="text-[12px] text-muted-foreground">Distribuição dos canais de captura</p>
      </div>
      <div className="h-[260px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
            <XAxis
              dataKey="origem"
              tickLine={false}
              axisLine={false}
              tick={{ fill: "#64748B", fontSize: 11 }}
            />
            <YAxis
              tickLine={false}
              axisLine={false}
              tick={{ fill: "#64748B", fontSize: 11, fontFamily: "var(--font-geist-mono)" }}
              width={28}
            />
            <Tooltip
              cursor={{ fill: "rgba(255,255,255,0.03)" }}
              contentStyle={{
                background: "rgba(15,17,23,0.95)",
                border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: 10,
                fontSize: 12,
              }}
              labelStyle={{ color: "#94A3B8" }}
              formatter={(v: number) => [formatarNumero(v), "Leads"]}
            />
            <Bar dataKey="total" radius={[6, 6, 0, 0]}>
              {data.map((_, i) => (
                <Cell key={i} fill={palette[i % palette.length]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  )
}
