"use client"

import Link from "next/link"
import { AnimatePresence, motion } from "framer-motion"
import { ArchiveRestore, Eye, MoreHorizontal, PenSquare } from "lucide-react"
import { toast } from "sonner"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { AvatarName } from "@/components/shared/avatar-name"
import { LeadStatusBadge } from "@/components/leads/lead-status-badge"
import { ScoreBar } from "@/components/leads/score-bar"
import type { Lead } from "@/lib/types"
import { itemVariants } from "@/components/animations/stagger"

interface LeadsTableProps {
  leads: Lead[]
  onArchive: (id: string) => void
}

function RowActions({
  lead,
  onArchive,
  visibleOnHover = false,
}: {
  lead: Lead
  onArchive: (id: string) => void
  visibleOnHover?: boolean
}) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          className={
            visibleOnHover
              ? "flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground transition-opacity hover:bg-white/[0.05] hover:text-foreground md:opacity-0 md:group-hover:opacity-100 md:focus:opacity-100 md:focus-visible:opacity-100"
              : "flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-white/[0.05] hover:text-foreground"
          }
          aria-label={`Ações para ${lead.nome}`}
        >
          <MoreHorizontal className="h-4 w-4" />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="end"
        className="w-44 border-white/[0.06] bg-[#0F1117]/95 backdrop-blur-md"
      >
        <DropdownMenuItem asChild>
          <Link href={`/dashboard/leads/${lead.id}`}>
            <Eye className="mr-2 h-3.5 w-3.5" /> Ver detalhes
          </Link>
        </DropdownMenuItem>
        <DropdownMenuItem
          onClick={() =>
            toast.info("Modo edição em breve", {
              description: "Disponível na próxima release.",
            })
          }
        >
          <PenSquare className="mr-2 h-3.5 w-3.5" /> Editar
        </DropdownMenuItem>
        <DropdownMenuItem
          className="text-[#FCA5A5] focus:text-[#FCA5A5]"
          onClick={() => {
            onArchive(lead.id)
            toast.success("Lead arquivado", {
              description: `${lead.nome} foi movido para o arquivo.`,
            })
          }}
        >
          <ArchiveRestore className="mr-2 h-3.5 w-3.5" /> Arquivar
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export function LeadsTable({ leads, onArchive }: LeadsTableProps) {
  return (
    <>
      {/* Desktop / tablet table view */}
      <div className="hidden overflow-hidden rounded-2xl border border-white/[0.06] bg-white/[0.02] backdrop-blur-md md:block">
        <div className="overflow-x-auto thin-scrollbar">
          <table className="min-w-[960px] w-full">
            <thead>
              <tr className="border-b border-white/[0.06] text-left text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                <th className="px-4 py-3">Lead</th>
                <th className="px-4 py-3">Telefone</th>
                <th className="px-4 py-3">Origem</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Última atividade</th>
                <th className="px-4 py-3">Score IA</th>
                <th className="w-10 px-4 py-3" />
              </tr>
            </thead>
            <tbody>
              <AnimatePresence initial={false}>
                {leads.map((l) => (
                  <motion.tr
                    key={l.id}
                    layout
                    variants={itemVariants}
                    initial="initial"
                    animate="animate"
                    exit={{ opacity: 0, x: -40, transition: { duration: 0.25 } }}
                    className="group relative border-b border-white/[0.04] text-[13px] hover:bg-white/[0.02]"
                  >
                    <td className="relative px-4 py-3">
                      <span className="absolute left-0 top-0 h-full w-[2px] scale-y-0 bg-indigo-400 transition-transform group-hover:scale-y-100" />
                      <Link
                        href={`/dashboard/leads/${l.id}`}
                        prefetch
                        className="flex items-center gap-3"
                      >
                        <AvatarName nome={l.nome} size="md" />
                        <div className="min-w-0">
                          <div className="truncate font-medium text-foreground">{l.nome}</div>
                          <div className="truncate text-[11px] text-muted-foreground">
                            {l.empresa}
                          </div>
                        </div>
                      </Link>
                    </td>
                    <td className="px-4 py-3 font-mono text-[12px] text-muted-foreground">
                      {l.telefone}
                    </td>
                    <td className="px-4 py-3">
                      <span className="inline-flex rounded-md border border-white/[0.06] bg-white/[0.02] px-2 py-0.5 text-[11px] text-muted-foreground">
                        {l.origem}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <LeadStatusBadge status={l.status} />
                    </td>
                    <td className="px-4 py-3 text-[12px] text-muted-foreground">
                      {l.ultimaAtividade}
                    </td>
                    <td className="px-4 py-3">
                      <ScoreBar score={l.scoreIA} />
                    </td>
                    <td className="px-4 py-3 text-right">
                      <RowActions lead={l} onArchive={onArchive} visibleOnHover />
                    </td>
                  </motion.tr>
                ))}
              </AnimatePresence>
            </tbody>
          </table>
        </div>
      </div>

      {/* Mobile card list */}
      <div className="space-y-3 md:hidden">
        <AnimatePresence initial={false}>
          {leads.map((l) => (
            <motion.article
              key={l.id}
              layout
              variants={itemVariants}
              initial="initial"
              animate="animate"
              exit={{ opacity: 0, x: -40, transition: { duration: 0.22 } }}
              className="relative overflow-hidden rounded-2xl border border-white/[0.06] bg-white/[0.02] p-4 backdrop-blur-md"
            >
              <div className="flex items-start gap-3">
                <Link
                  href={`/dashboard/leads/${l.id}`}
                  prefetch
                  className="flex min-w-0 flex-1 items-start gap-3"
                >
                  <AvatarName nome={l.nome} size="md" />
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-[14px] font-medium text-foreground">
                      {l.nome}
                    </div>
                    <div className="truncate text-[11.5px] text-muted-foreground">
                      {l.empresa}
                    </div>
                    <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                      <LeadStatusBadge status={l.status} />
                      <span className="rounded-md border border-white/[0.06] bg-white/[0.02] px-1.5 py-0.5 text-[10.5px] text-muted-foreground">
                        {l.origem}
                      </span>
                    </div>
                  </div>
                </Link>
                <RowActions lead={l} onArchive={onArchive} />
              </div>

              <div className="mt-3 flex items-center gap-3">
                <div className="flex-1">
                  <div className="mb-1 flex items-center justify-between text-[10.5px] uppercase tracking-wider text-muted-foreground">
                    <span>Score IA</span>
                    <span className="font-mono text-foreground/80">{l.scoreIA}</span>
                  </div>
                  <ScoreBar score={l.scoreIA} />
                </div>
              </div>

              <div className="mt-3 flex items-center justify-between border-t border-white/[0.04] pt-2.5 text-[11px] text-muted-foreground">
                <span className="font-mono">{l.telefone}</span>
                <span>{l.ultimaAtividade}</span>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </div>
    </>
  )
}
