"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Bell, CheckCheck, Sparkles, TrendingUp, Users } from "lucide-react"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { cn } from "@/lib/utils"

type Notification = {
  id: string
  titulo: string
  descricao: string
  quando: string
  icone: typeof Bell
  tipo: "lead" | "ia" | "metrica"
  lida: boolean
}

const notificacoesIniciais: Notification[] = [
  {
    id: "n1",
    titulo: "3 novos leads qualificados",
    descricao: "Score acima de 85 — revise o painel de Leads.",
    quando: "há 12 minutos",
    icone: Users,
    tipo: "lead",
    lida: false,
  },
  {
    id: "n2",
    titulo: "IA Copiloto concluiu uma cadência",
    descricao: "5 mensagens enviadas para leads em Contato Feito.",
    quando: "há 48 minutos",
    icone: Sparkles,
    tipo: "ia",
    lida: false,
  },
  {
    id: "n3",
    titulo: "Meta mensal atingida em 78%",
    descricao: "Faltam 7 dias — você está no ritmo ideal.",
    quando: "há 2 horas",
    icone: TrendingUp,
    tipo: "metrica",
    lida: true,
  },
]

const tipoCor: Record<Notification["tipo"], string> = {
  lead: "bg-emerald-500/15 text-emerald-300",
  ia: "bg-indigo-500/15 text-indigo-300",
  metrica: "bg-sky-500/15 text-sky-300",
}

export function NotificationsPopover() {
  const [notificacoes, setNotificacoes] = useState(notificacoesIniciais)
  const [open, setOpen] = useState(false)

  const naoLidas = notificacoes.filter((n) => !n.lida).length

  function marcarTodasLidas() {
    setNotificacoes((prev) => prev.map((n) => ({ ...n, lida: true })))
  }

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <motion.button
          type="button"
          aria-label={`Notificações${naoLidas > 0 ? ` (${naoLidas} novas)` : ""}`}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.94 }}
          className="relative flex h-9 w-9 items-center justify-center rounded-lg border border-hairline bg-surface-muted text-foreground transition-colors hover:bg-accent"
        >
          <Bell className="h-4 w-4" />
          {naoLidas > 0 && (
            <span className="absolute right-1.5 top-1.5 flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-indigo-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-indigo-400" />
            </span>
          )}
        </motion.button>
      </PopoverTrigger>
      <PopoverContent
        align="end"
        sideOffset={8}
        className="w-[min(calc(100vw-1.5rem),360px)] border-hairline bg-popover/95 p-0 backdrop-blur-md"
      >
        <div className="flex items-center justify-between border-b border-hairline px-4 py-3">
          <div>
            <div className="text-[13px] font-semibold text-foreground">Notificações</div>
            <div className="text-[11.5px] text-muted-foreground">
              {naoLidas > 0 ? `${naoLidas} não lidas` : "Tudo em dia"}
            </div>
          </div>
          {naoLidas > 0 && (
            <button
              type="button"
              onClick={marcarTodasLidas}
              className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-[11.5px] font-medium text-indigo-400 transition-colors hover:bg-indigo-500/10"
            >
              <CheckCheck className="h-3 w-3" />
              Marcar tudo
            </button>
          )}
        </div>

        <ul className="max-h-[60vh] overflow-y-auto thin-scrollbar">
          {notificacoes.map((n) => {
            const Icon = n.icone
            return (
              <li
                key={n.id}
                className={cn(
                  "group relative flex gap-3 border-b border-hairline px-4 py-3 transition-colors last:border-b-0",
                  !n.lida && "bg-indigo-500/[0.04]",
                )}
              >
                <div
                  className={cn(
                    "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg",
                    tipoCor[n.tipo],
                  )}
                >
                  <Icon className="h-3.5 w-3.5" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <p className="truncate text-[12.5px] font-medium text-foreground">
                      {n.titulo}
                    </p>
                    {!n.lida && (
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-400"
                      />
                    )}
                  </div>
                  <p className="mt-0.5 text-[11.5px] leading-relaxed text-muted-foreground">
                    {n.descricao}
                  </p>
                  <p className="mt-1 font-mono text-[10.5px] text-muted-foreground/80">
                    {n.quando}
                  </p>
                </div>
              </li>
            )
          })}

          {notificacoes.length === 0 && (
            <li className="px-4 py-10 text-center text-[12.5px] text-muted-foreground">
              Nenhuma notificação por enquanto.
            </li>
          )}
        </ul>

        <div className="border-t border-hairline px-4 py-2 text-center">
          <button
            type="button"
            className="text-[11.5px] font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Ver todas as notificações
          </button>
        </div>
      </PopoverContent>
    </Popover>
  )
}
