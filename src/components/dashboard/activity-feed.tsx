"use client"

import { motion } from "framer-motion"
import { CalendarCheck, MessageSquare, Sparkles, UserPlus, TrendingUp, ArrowRightLeft } from "lucide-react"
import type { LucideIcon } from "lucide-react"
import { Stagger, StaggerItem } from "@/components/animations/stagger"
import type { Atividade, AtividadeTipo } from "@/lib/types"
import { atividades } from "@/lib/mock/dashboard"
import { cn } from "@/lib/utils"

const iconMap: Record<AtividadeTipo, LucideIcon> = {
  lead_convertido: TrendingUp,
  ia_resposta: Sparkles,
  novo_lead: UserPlus,
  mensagem_enviada: MessageSquare,
  reuniao_agendada: CalendarCheck,
  status_alterado: ArrowRightLeft,
}

const colorMap: Record<Atividade["cor"], { text: string; bg: string; border: string }> = {
  success: { text: "text-[#86EFAC]", bg: "bg-[#22C55E]/10", border: "border-[#22C55E]/25" },
  info: { text: "text-[#7DD3FC]", bg: "bg-[#38BDF8]/10", border: "border-[#38BDF8]/25" },
  accent: { text: "text-indigo-300", bg: "bg-indigo-500/10", border: "border-indigo-400/25" },
  warning: { text: "text-[#FCD34D]", bg: "bg-[#F59E0B]/10", border: "border-[#F59E0B]/25" },
  danger: { text: "text-[#FCA5A5]", bg: "bg-[#EF4444]/10", border: "border-[#EF4444]/25" },
}

export function ActivityFeed() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4, duration: 0.5 }}
      className="flex h-full flex-col rounded-2xl border border-white/[0.06] bg-white/[0.02] p-5 backdrop-blur-md"
    >
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h3 className="text-[15px] font-semibold text-foreground">Atividade recente</h3>
          <p className="text-[12px] text-muted-foreground">Últimas 24 horas</p>
        </div>
        <span className="flex h-2 w-2 items-center justify-center">
          <span className="absolute h-2 w-2 animate-ping rounded-full bg-[#22C55E]/60" />
          <span className="relative h-1.5 w-1.5 rounded-full bg-[#22C55E]" />
        </span>
      </div>

      <Stagger className="thin-scrollbar -mx-1 flex-1 space-y-1 overflow-y-auto pr-1 max-h-[400px]">
        {atividades.map((a) => {
          const Icon = iconMap[a.tipo]
          const c = colorMap[a.cor]
          return (
            <StaggerItem key={a.id}>
              <div className="group flex items-start gap-3 rounded-lg px-1 py-2 hover:bg-white/[0.02]">
                <div
                  className={cn(
                    "flex h-7 w-7 shrink-0 items-center justify-center rounded-md border",
                    c.bg,
                    c.border,
                  )}
                >
                  <Icon className={cn("h-3.5 w-3.5", c.text)} />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-[13px] leading-snug text-foreground">{a.texto}</p>
                  <div className="mt-0.5 flex items-center gap-2 text-[11px] text-muted-foreground">
                    <span>{a.tempo}</span>
                    {a.valor && (
                      <>
                        <span className="text-muted-foreground/40">•</span>
                        <span className="font-mono text-[#86EFAC]">{a.valor}</span>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </StaggerItem>
          )
        })}
      </Stagger>
    </motion.div>
  )
}
