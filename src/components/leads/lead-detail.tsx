"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowLeft, Building2, Calendar, Mail, Phone, Tag } from "lucide-react"
import { AvatarName } from "@/components/shared/avatar-name"
import { LeadStatusBadge } from "@/components/leads/lead-status-badge"
import { ScoreGauge } from "@/components/leads/score-gauge"
import { Timeline } from "@/components/leads/timeline"
import { AIPanel } from "@/components/leads/ai-panel"
import { PageTransition } from "@/components/animations/page-transition"
import type { HistoricoItem, Lead } from "@/lib/types"
import { formatarMoeda } from "@/lib/formatters"

interface LeadDetailProps {
  lead: Lead
  historico: HistoricoItem[]
}

export function LeadDetail({ lead, historico }: LeadDetailProps) {
  return (
    <PageTransition className="mx-auto max-w-[1400px] space-y-6">
      <motion.div whileHover={{ x: -2 }} className="inline-block">
        <Link
          href="/dashboard/leads"
          className="group inline-flex items-center gap-1.5 text-[12.5px] text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" />
          Voltar para leads
        </Link>
      </motion.div>

      {/* Header */}
      <div className="flex flex-col gap-6 rounded-2xl border border-white/[0.06] bg-white/[0.02] p-4 backdrop-blur-md sm:p-5 lg:flex-row lg:flex-wrap lg:items-start lg:justify-between">
        <div className="flex items-start gap-3 sm:items-center sm:gap-4">
          <AvatarName nome={lead.nome} size="xl" />
          <div className="min-w-0">
            <h1 className="truncate text-[20px] font-semibold tracking-tight text-foreground sm:text-[22px]">
              {lead.nome}
            </h1>
            <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-[12px] text-muted-foreground sm:text-[12.5px]">
              <span className="inline-flex items-center gap-1.5">
                <Building2 className="h-3.5 w-3.5 shrink-0" />
                <span className="truncate">{lead.empresa}</span>
              </span>
              <span className="text-muted-foreground/40">•</span>
              <span>Criado em {new Date(lead.criadoEm).toLocaleDateString("pt-BR")}</span>
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <LeadStatusBadge status={lead.status} />
              <span className="inline-flex items-center gap-1 rounded-md border border-white/[0.08] bg-white/[0.02] px-2 py-0.5 text-[11px] text-muted-foreground">
                Origem: <span className="text-foreground">{lead.origem}</span>
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between gap-4 border-t border-white/[0.05] pt-4 sm:gap-6 lg:border-none lg:pt-0">
          {lead.valorEstimado && (
            <div>
              <div className="text-[10.5px] uppercase tracking-wider text-muted-foreground">
                Valor estimado
              </div>
              <div className="mt-0.5 font-mono text-[20px] font-semibold text-[#86EFAC] sm:text-[22px]">
                {formatarMoeda(lead.valorEstimado)}
              </div>
            </div>
          )}
          <div className="flex flex-col items-center">
            <ScoreGauge score={lead.scoreIA} />
            <span className="mt-1 text-[10.5px] uppercase tracking-wider text-muted-foreground">
              Score IA
            </span>
          </div>
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-5">
        {/* Left column */}
        <div className="space-y-5 lg:col-span-2">
          <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-5 backdrop-blur-md">
            <h3 className="mb-4 text-[13px] font-semibold uppercase tracking-wider text-muted-foreground">
              Contato
            </h3>
            <dl className="space-y-3 text-[13px]">
              <div className="flex items-center gap-3">
                <Phone className="h-3.5 w-3.5 text-muted-foreground" />
                <dt className="sr-only">Telefone</dt>
                <dd className="font-mono text-foreground">{lead.telefone}</dd>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-3.5 w-3.5 text-muted-foreground" />
                <dt className="sr-only">Email</dt>
                <dd className="truncate text-foreground">{lead.email}</dd>
              </div>
              <div className="flex items-center gap-3">
                <Calendar className="h-3.5 w-3.5 text-muted-foreground" />
                <dt className="sr-only">Última atividade</dt>
                <dd className="text-muted-foreground">Ativo {lead.ultimaAtividade}</dd>
              </div>
            </dl>

            {lead.tags && lead.tags.length > 0 && (
              <>
                <div className="my-4 h-px bg-white/[0.06]" />
                <div className="flex items-start gap-2">
                  <Tag className="mt-0.5 h-3.5 w-3.5 text-muted-foreground" />
                  <div className="flex flex-wrap gap-1.5">
                    {lead.tags.map((t, i) => (
                      <motion.span
                        key={t}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.2 + i * 0.06, type: "spring", stiffness: 280 }}
                        className="rounded-md border border-indigo-400/25 bg-indigo-500/10 px-2 py-0.5 text-[11px] font-medium text-indigo-300"
                      >
                        {t}
                      </motion.span>
                    ))}
                  </div>
                </div>
              </>
            )}

            {lead.observacoes && (
              <>
                <div className="my-4 h-px bg-white/[0.06]" />
                <p className="text-[12.5px] leading-relaxed text-muted-foreground">{lead.observacoes}</p>
              </>
            )}
          </div>

          <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-5 backdrop-blur-md">
            <h3 className="mb-4 text-[13px] font-semibold uppercase tracking-wider text-muted-foreground">
              Histórico
            </h3>
            <Timeline items={historico} />
          </div>
        </div>

        {/* Right column */}
        <div className="lg:col-span-3">
          <AIPanel lead={lead} />
        </div>
      </div>
    </PageTransition>
  )
}
