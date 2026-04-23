"use client"

import { motion } from "framer-motion"
import { CheckCircle2, Sparkles, TrendingUp } from "lucide-react"
import { AvatarName } from "@/components/shared/avatar-name"

interface NotifCard {
  nome: string
  texto: string
  valor: string
  icon: "check" | "sparkles" | "trending"
}

const cards: NotifCard[] = [
  {
    nome: "Rafaela Mendonça",
    texto: "Fechou Plano Pro",
    valor: "R$ 497/mês",
    icon: "check",
  },
  {
    nome: "Pedro Hashimoto",
    texto: "IA qualificou o lead",
    valor: "Score 94/100",
    icon: "sparkles",
  },
  {
    nome: "Amanda Ribeiro",
    texto: "Plano Pro anual",
    valor: "+21% MRR",
    icon: "trending",
  },
]

const iconMap = {
  check: { Icon: CheckCircle2, color: "text-[#86EFAC]", bg: "bg-[#22C55E]/15", border: "border-[#22C55E]/30" },
  sparkles: { Icon: Sparkles, color: "text-[#A5B4FC]", bg: "bg-indigo-500/15", border: "border-indigo-400/30" },
  trending: { Icon: TrendingUp, color: "text-[#7DD3FC]", bg: "bg-[#38BDF8]/15", border: "border-[#38BDF8]/30" },
}

export function FloatingCards() {
  return (
    <div className="relative w-full max-w-md">
      <div className="mb-3 flex items-center gap-2 text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
        </span>
        Ao vivo na plataforma
      </div>

      <ul className="space-y-2.5">
        {cards.map((c, i) => {
          const { Icon, color, bg, border } = iconMap[c.icon]
          return (
            <motion.li
              key={c.nome}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.7 + i * 0.12, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="flex items-center gap-3 rounded-xl border border-white/[0.08] bg-white/[0.04] p-2.5 backdrop-blur-md shadow-[0_8px_30px_rgba(0,0,0,0.25)]"
            >
              <AvatarName nome={c.nome} size="md" />
              <div className="min-w-0 flex-1">
                <div className="truncate text-[12.5px] font-medium text-foreground">{c.nome}</div>
                <div className="truncate text-[11.5px] text-muted-foreground">{c.texto}</div>
              </div>
              <div className="flex flex-col items-end gap-1">
                <div className={`flex h-6 w-6 items-center justify-center rounded-md border ${bg} ${border}`}>
                  <Icon className={`h-3 w-3 ${color}`} />
                </div>
                <span className="font-mono text-[10px] leading-none text-muted-foreground">{c.valor}</span>
              </div>
            </motion.li>
          )
        })}
      </ul>
    </div>
  )
}
