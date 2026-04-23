"use client"

import { useMemo, useState } from "react"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"
import {
  DndContext,
  type DragEndEvent,
  type DragStartEvent,
  DragOverlay,
  PointerSensor,
  TouchSensor,
  KeyboardSensor,
  useDroppable,
  useSensor,
  useSensors,
  closestCorners,
} from "@dnd-kit/core"
import { useSortable, SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable"
import { CSS } from "@dnd-kit/utilities"
import { AvatarName } from "@/components/shared/avatar-name"
import { ScoreBar } from "@/components/leads/score-bar"
import { formatarMoeda } from "@/lib/formatters"
import type { Lead, LeadStatus } from "@/lib/types"
import { cn } from "@/lib/utils"

type Coluna = {
  id: LeadStatus
  label: string
  gradiente: string
  dot: string
  ring: string
}

const colunas: Coluna[] = [
  {
    id: "novo",
    label: "Novo",
    gradiente: "from-sky-400/20 to-transparent",
    dot: "bg-sky-400",
    ring: "ring-sky-400/40",
  },
  {
    id: "contato_feito",
    label: "Contato Feito",
    gradiente: "from-amber-400/20 to-transparent",
    dot: "bg-amber-400",
    ring: "ring-amber-400/40",
  },
  {
    id: "fechado",
    label: "Fechado",
    gradiente: "from-emerald-400/20 to-transparent",
    dot: "bg-emerald-400",
    ring: "ring-emerald-400/40",
  },
  {
    id: "perdido",
    label: "Perdido",
    gradiente: "from-rose-400/20 to-transparent",
    dot: "bg-rose-400",
    ring: "ring-rose-400/40",
  },
]

function LeadCard({
  lead,
  isDragging,
  onNavigate,
}: {
  lead: Lead
  isDragging?: boolean
  onNavigate?: (id: string) => void
}) {
  return (
    <div
      role={onNavigate ? "button" : undefined}
      tabIndex={onNavigate ? 0 : -1}
      onKeyDown={(e) => {
        if (!onNavigate) return
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault()
          onNavigate(lead.id)
        }
      }}
      className={cn(
        "block rounded-xl border border-hairline bg-card p-3 transition-colors",
        !isDragging && "hover:border-indigo-400/30 hover:bg-accent",
        isDragging && "shadow-[0_20px_50px_-10px_rgba(99,102,241,0.4)] ring-2 ring-indigo-400/50",
      )}
    >
      <div className="flex items-center gap-2.5">
        <AvatarName nome={lead.nome} size="sm" />
        <div className="min-w-0 flex-1">
          <div className="truncate text-[12.5px] font-medium text-foreground">{lead.nome}</div>
          <div className="truncate text-[10.5px] text-muted-foreground">{lead.empresa}</div>
        </div>
      </div>
      <div className="mt-2.5">
        <ScoreBar score={lead.scoreIA} />
      </div>
      <div className="mt-2 flex items-center justify-between text-[10.5px] text-muted-foreground">
        <span>{lead.origem}</span>
        {lead.valorEstimado && (
          <span className="font-mono text-foreground/80">{formatarMoeda(lead.valorEstimado)}</span>
        )}
      </div>
    </div>
  )
}

function SortableCard({
  lead,
  onNavigate,
}: {
  lead: Lead
  onNavigate: (id: string) => void
}) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: lead.id, data: { status: lead.status } })

  const style = {
    transform: CSS.Translate.toString(transform),
    transition,
    opacity: isDragging ? 0.35 : 1,
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      onClick={(e) => {
        // Avoid navigation after a drag
        if (e.defaultPrevented) return
        onNavigate(lead.id)
      }}
      className="touch-none select-none"
    >
      <LeadCard lead={lead} />
    </div>
  )
}

function Column({
  coluna,
  items,
  onNavigate,
}: {
  coluna: Coluna
  items: Lead[]
  onNavigate: (id: string) => void
}) {
  const { setNodeRef, isOver } = useDroppable({
    id: coluna.id,
    data: { status: coluna.id },
  })

  const total = items.reduce((acc, l) => acc + (l.valorEstimado ?? 0), 0)

  return (
    <motion.div
      ref={setNodeRef}
      role="listitem"
      aria-label={`Coluna ${coluna.label} — ${items.length} leads`}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className={cn(
        "flex w-[85vw] max-w-[320px] shrink-0 snap-start flex-col rounded-2xl border bg-surface-muted p-3 backdrop-blur-md transition-all md:w-auto md:max-w-none md:shrink",
        isOver
          ? cn("ring-2 ring-inset", coluna.ring, "border-transparent")
          : "border-hairline",
      )}
    >
      <div className={cn("mb-3 rounded-xl bg-gradient-to-b px-3 py-2.5", coluna.gradiente)}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className={cn("h-1.5 w-1.5 rounded-full", coluna.dot)} />
            <span className="text-[12.5px] font-semibold text-foreground">{coluna.label}</span>
            <span className="rounded-md border border-hairline bg-surface px-1.5 py-[1px] font-mono text-[10.5px] text-muted-foreground">
              {items.length}
            </span>
          </div>
          <span className="font-mono text-[11px] text-muted-foreground">{formatarMoeda(total)}</span>
        </div>
      </div>

      <SortableContext
        id={coluna.id}
        items={items.map((l) => l.id)}
        strategy={verticalListSortingStrategy}
      >
        <div className="flex min-h-[80px] flex-1 flex-col gap-2">
          {items.map((l) => (
            <SortableCard key={l.id} lead={l} onNavigate={onNavigate} />
          ))}

          {items.length === 0 && (
            <div
              className={cn(
                "flex h-24 items-center justify-center rounded-xl border border-dashed text-[11.5px] text-muted-foreground transition-colors",
                isOver ? "border-indigo-400/40 text-indigo-300" : "border-hairline",
              )}
            >
              {isOver ? "Solte para mover aqui" : "Sem leads aqui"}
            </div>
          )}
        </div>
      </SortableContext>
    </motion.div>
  )
}

export function KanbanBoard({ leads: leadsProp }: { leads: Lead[] }) {
  const router = useRouter()
  const [leads, setLeads] = useState<Lead[]>(leadsProp)
  const [activeId, setActiveId] = useState<string | null>(null)

  const sensors = useSensors(
    // Require 8px movement before activating: clicks still work for navigation
    useSensor(PointerSensor, { activationConstraint: { distance: 8 } }),
    useSensor(TouchSensor, { activationConstraint: { delay: 180, tolerance: 8 } }),
    useSensor(KeyboardSensor),
  )

  const itemsByStatus = useMemo(() => {
    const map: Record<LeadStatus, Lead[]> = {
      novo: [],
      contato_feito: [],
      fechado: [],
      perdido: [],
    }
    for (const l of leads) map[l.status].push(l)
    return map
  }, [leads])

  const activeLead = activeId ? leads.find((l) => l.id === activeId) : null

  function handleDragStart(e: DragStartEvent) {
    setActiveId(String(e.active.id))
  }

  function handleDragEnd(e: DragEndEvent) {
    const { active, over } = e
    setActiveId(null)
    if (!over) return

    const activeId = String(active.id)
    const overId = String(over.id)

    setLeads((prev) => {
      const activeLead = prev.find((l) => l.id === activeId)
      if (!activeLead) return prev

      // Determine destination status: over can be a column (status id) or a card
      let destStatus: LeadStatus = activeLead.status
      const statuses: LeadStatus[] = ["novo", "contato_feito", "fechado", "perdido"]
      if (statuses.includes(overId as LeadStatus)) {
        destStatus = overId as LeadStatus
      } else {
        const overLead = prev.find((l) => l.id === overId)
        if (overLead) destStatus = overLead.status
      }

      if (destStatus === activeLead.status) return prev

      return prev.map((l) => (l.id === activeId ? { ...l, status: destStatus } : l))
    })
  }

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCorners}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      onDragCancel={() => setActiveId(null)}
    >
      <div
        className="-mx-3 flex snap-x snap-mandatory gap-4 overflow-x-auto px-3 pb-3 thin-scrollbar sm:-mx-4 sm:px-4 md:mx-0 md:grid md:grid-cols-2 md:overflow-visible md:px-0 md:pb-0 xl:grid-cols-4"
        role="list"
        aria-label="Funil de vendas"
      >
        {colunas.map((c) => (
          <Column
            key={c.id}
            coluna={c}
            items={itemsByStatus[c.id]}
            onNavigate={(id) => router.push(`/dashboard/leads/${id}`)}
          />
        ))}
      </div>

      <DragOverlay dropAnimation={{ duration: 200, easing: "cubic-bezier(0.2, 0, 0, 1)" }}>
        {activeLead ? (
          <div className="w-[280px] cursor-grabbing">
            <LeadCard lead={activeLead} isDragging />
          </div>
        ) : null}
      </DragOverlay>
    </DndContext>
  )
}
