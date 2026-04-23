"use client"

import { useMemo, useState } from "react"
import { motion } from "framer-motion"
import { Calendar, Search } from "lucide-react"
import { PageTransition } from "@/components/animations/page-transition"
import { Stagger } from "@/components/animations/stagger"
import { Input } from "@/components/ui/input"
import { NewLeadDialog } from "@/components/leads/new-lead-dialog"
import { LeadsTable } from "@/components/leads/leads-table"
import { EmptyState } from "@/components/shared/empty-state"
import { leads as leadsMock } from "@/lib/mock/leads"
import type { LeadStatus } from "@/lib/types"
import { cn } from "@/lib/utils"

type Filtro = "todos" | LeadStatus

const tabs: { id: Filtro; label: string }[] = [
  { id: "todos", label: "Todos" },
  { id: "novo", label: "Novo" },
  { id: "contato_feito", label: "Contato feito" },
  { id: "fechado", label: "Fechado" },
  { id: "perdido", label: "Perdido" },
]

export default function LeadsPage() {
  const [leads, setLeads] = useState(leadsMock)
  const [filtro, setFiltro] = useState<Filtro>("todos")
  const [busca, setBusca] = useState("")

  const contadores = useMemo(() => {
    return tabs.reduce(
      (acc, t) => {
        acc[t.id] = t.id === "todos" ? leads.length : leads.filter((l) => l.status === t.id).length
        return acc
      },
      {} as Record<Filtro, number>,
    )
  }, [leads])

  const filtered = useMemo(() => {
    return leads.filter((l) => {
      if (filtro !== "todos" && l.status !== filtro) return false
      if (!busca.trim()) return true
      const q = busca.trim().toLowerCase()
      return (
        l.nome.toLowerCase().includes(q) ||
        l.telefone.includes(q) ||
        l.email.toLowerCase().includes(q) ||
        l.empresa.toLowerCase().includes(q)
      )
    })
  }, [leads, filtro, busca])

  function handleArchive(id: string) {
    setLeads((prev) => prev.filter((l) => l.id !== id))
  }

  return (
    <PageTransition className="mx-auto max-w-[1400px] space-y-5">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="text-[22px] font-semibold tracking-tight text-foreground sm:text-[26px]">Leads</h1>
            <span className="rounded-full border border-white/[0.08] bg-white/[0.03] px-2 py-0.5 font-mono text-[11px] text-muted-foreground">
              {leads.length}
            </span>
          </div>
          <p className="mt-1 text-[13px] text-muted-foreground">
            Gerencie, qualifique e acompanhe cada lead com assistência de IA.
          </p>
        </div>
        <NewLeadDialog />
      </div>

      {/* Filters */}
      <Stagger className="flex flex-col gap-3 lg:flex-row lg:items-center">
        <div
          className="-mx-1 overflow-x-auto px-1 thin-scrollbar lg:mx-0 lg:px-0"
          role="tablist"
          aria-label="Filtrar leads por status"
        >
          <div className="relative inline-flex rounded-lg border border-white/[0.06] bg-white/[0.02] p-0.5">
            {tabs.map((t) => {
              const active = filtro === t.id
              return (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFiltro(t.id)}
                  className={cn(
                    "relative shrink-0 rounded-md px-3 py-1.5 text-[12px] font-medium transition-colors",
                    active ? "text-foreground" : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="leads-tab-pill"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-md bg-white/[0.06] ring-1 ring-inset ring-white/[0.08]"
                    />
                  )}
                  <span className="relative inline-flex items-center gap-1.5 whitespace-nowrap">
                    {t.label}
                    <span className="rounded-full bg-white/[0.06] px-1.5 py-px font-mono text-[10px] text-muted-foreground">
                      {contadores[t.id]}
                    </span>
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        <div className="flex flex-col gap-2 sm:flex-row sm:items-center lg:ml-auto">
          <div className="relative flex-1 sm:w-[260px] sm:flex-none">
            <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={busca}
              onChange={(e) => setBusca(e.target.value)}
              placeholder="Buscar nome, empresa, telefone..."
              className="h-9 w-full border-white/[0.08] bg-white/[0.02] pl-8 text-[13px]"
              aria-label="Buscar leads"
            />
          </div>
          <button
            type="button"
            className="inline-flex h-9 shrink-0 items-center justify-center gap-1.5 rounded-lg border border-white/[0.08] bg-white/[0.02] px-3 text-[12px] text-muted-foreground transition-colors hover:bg-white/[0.05] hover:text-foreground"
          >
            <Calendar className="h-3.5 w-3.5" />
            <span className="whitespace-nowrap">Últimos 30 dias</span>
          </button>
        </div>
      </Stagger>

      {filtered.length === 0 ? (
        <EmptyState
          title="Nenhum lead encontrado"
          description="Tente ajustar os filtros, a busca, ou crie seu primeiro lead para começar."
          actionLabel="Criar primeiro lead"
          onAction={() => setFiltro("todos")}
        />
      ) : (
        <Stagger>
          <LeadsTable leads={filtered} onArchive={handleArchive} />
        </Stagger>
      )}
    </PageTransition>
  )
}
