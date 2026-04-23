"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Switch } from "@/components/ui/switch"

interface Notif {
  id: string
  titulo: string
  descricao: string
  defaultOn: boolean
}

const notifs: Notif[] = [
  {
    id: "novo_lead",
    titulo: "Novos leads",
    descricao: "Receba um aviso cada vez que um lead novo entra no funil.",
    defaultOn: true,
  },
  {
    id: "lead_qualificado",
    titulo: "Lead qualificado pela IA",
    descricao: "A IA classificou o lead com score ≥ 80. Hora de agir.",
    defaultOn: true,
  },
  {
    id: "lead_convertido",
    titulo: "Lead convertido",
    descricao: "Avise-me quando um lead fechar — com valor do contrato.",
    defaultOn: true,
  },
  {
    id: "semanal",
    titulo: "Resumo semanal por email",
    descricao: "Recebe segunda-feira às 8h com métricas e destaques da semana.",
    defaultOn: false,
  },
  {
    id: "inatividade",
    titulo: "Leads parados há mais de 3 dias",
    descricao: "Mantenha o funil em movimento — alertas de dormência.",
    defaultOn: true,
  },
  {
    id: "novidades",
    titulo: "Novidades do produto",
    descricao: "Receba apenas releases relevantes, no máximo 1 por mês.",
    defaultOn: false,
  },
]

export function NotificationsSection() {
  const [values, setValues] = useState<Record<string, boolean>>(
    Object.fromEntries(notifs.map((n) => [n.id, n.defaultOn])),
  )

  return (
    <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-6 backdrop-blur-md">
      <h2 className="text-[18px] font-semibold text-foreground">Notificações</h2>
      <p className="mt-0.5 text-[13px] text-muted-foreground">
        Escolha exatamente o que e quando você quer ouvir sobre seu funil.
      </p>

      <ul className="mt-6 divide-y divide-white/[0.06]">
        {notifs.map((n, i) => (
          <motion.li
            key={n.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 * i, duration: 0.3 }}
            className="flex items-center justify-between gap-4 py-3.5"
          >
            <div>
              <div className="text-[13.5px] font-medium text-foreground">{n.titulo}</div>
              <div className="text-[12px] text-muted-foreground">{n.descricao}</div>
            </div>
            <Switch
              checked={values[n.id]}
              onCheckedChange={(v) => setValues((p) => ({ ...p, [n.id]: v }))}
              className="data-[state=checked]:bg-indigo-500"
            />
          </motion.li>
        ))}
      </ul>
    </div>
  )
}
