"use client"

import { motion } from "framer-motion"
import { PageTransition } from "@/components/animations/page-transition"
import { KanbanBoard } from "@/components/funil/kanban-board"
import { leads } from "@/lib/mock/leads"

export default function FunilPage() {
  return (
    <PageTransition className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="flex flex-wrap items-end justify-between gap-4"
      >
        <div>
          <h1 className="text-[24px] font-semibold tracking-tight text-gradient sm:text-[26px]">
            Funil de vendas
          </h1>
          <p className="mt-1 text-[13px] text-muted-foreground">
            Arraste os leads entre as colunas para atualizar o estágio. Clique em um card para ver detalhes.
          </p>
          <p className="mt-2 text-[11.5px] text-muted-foreground/80 md:hidden">
            Deslize as colunas horizontalmente para navegar. No celular, toque e segure um card para arrastá-lo.
          </p>
        </div>
      </motion.div>

      <KanbanBoard leads={leads} />
    </PageTransition>
  )
}
