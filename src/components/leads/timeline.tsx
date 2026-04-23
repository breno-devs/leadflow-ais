"use client"

import { ArrowRightLeft, CalendarCheck, MessageSquare, Sparkles, TrendingUp, UserPlus } from "lucide-react"
import type { LucideIcon } from "lucide-react"
import { Stagger, StaggerItem } from "@/components/animations/stagger"
import type { HistoricoItem, AtividadeTipo } from "@/lib/types"

const iconMap: Record<AtividadeTipo, LucideIcon> = {
  lead_convertido: TrendingUp,
  ia_resposta: Sparkles,
  novo_lead: UserPlus,
  mensagem_enviada: MessageSquare,
  reuniao_agendada: CalendarCheck,
  status_alterado: ArrowRightLeft,
}

const colorMap: Record<AtividadeTipo, { bg: string; border: string; text: string }> = {
  lead_convertido: { bg: "bg-[#22C55E]/12", border: "border-[#22C55E]/30", text: "text-[#86EFAC]" },
  ia_resposta: { bg: "bg-indigo-500/12", border: "border-indigo-400/30", text: "text-indigo-300" },
  novo_lead: { bg: "bg-[#38BDF8]/12", border: "border-[#38BDF8]/30", text: "text-[#7DD3FC]" },
  mensagem_enviada: { bg: "bg-[#38BDF8]/12", border: "border-[#38BDF8]/30", text: "text-[#7DD3FC]" },
  reuniao_agendada: { bg: "bg-[#F59E0B]/12", border: "border-[#F59E0B]/30", text: "text-[#FCD34D]" },
  status_alterado: { bg: "bg-white/[0.06]", border: "border-white/[0.1]", text: "text-foreground" },
}

export function Timeline({ items }: { items: HistoricoItem[] }) {
  return (
    <Stagger className="relative space-y-4">
      <span className="absolute left-[17px] top-3 bottom-3 w-px bg-gradient-to-b from-white/[0.1] via-white/[0.06] to-transparent" />
      {items.map((item) => {
        const Icon = iconMap[item.tipo]
        const c = colorMap[item.tipo]
        return (
          <StaggerItem key={item.id}>
            <div className="relative flex gap-3">
              <div
                className={`z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border ${c.bg} ${c.border}`}
              >
                <Icon className={`h-4 w-4 ${c.text}`} />
              </div>
              <div className="flex-1 pb-1">
                <div className="flex items-center justify-between gap-3">
                  <h4 className="text-[13px] font-medium text-foreground">{item.titulo}</h4>
                  <span className="shrink-0 font-mono text-[11px] text-muted-foreground">{item.tempo}</span>
                </div>
                <p className="mt-0.5 text-[12.5px] leading-relaxed text-muted-foreground">{item.descricao}</p>
                {item.autor && (
                  <span className="mt-1 inline-block rounded-md bg-white/[0.03] px-1.5 py-0.5 text-[10.5px] text-muted-foreground">
                    {item.autor}
                  </span>
                )}
              </div>
            </div>
          </StaggerItem>
        )
      })}
    </Stagger>
  )
}
