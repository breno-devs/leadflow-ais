"use client"

import Link from "next/link"
import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Check, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

type Ciclo = "mensal" | "anual"

interface Plano {
  slug: string
  nome: string
  descricao: string
  precoMensal: number | "custom"
  precoAnual: number | "custom"
  destaque?: boolean
  cta: string
  features: string[]
}

const planos: Plano[] = [
  {
    slug: "starter",
    nome: "Starter",
    descricao: "Para times pequenos validando o motor comercial.",
    precoMensal: 149,
    precoAnual: 119,
    cta: "Começar grátis",
    features: [
      "Até 3 usuários",
      "1.000 leads por mês",
      "IA Copiloto — modo básico",
      "Scoring contextual",
      "Suporte por e-mail",
    ],
  },
  {
    slug: "pro",
    nome: "Pro",
    descricao: "O plano mais escolhido — para times comerciais em escala.",
    precoMensal: 497,
    precoAnual: 397,
    destaque: true,
    cta: "Assinar Pro",
    features: [
      "Até 15 usuários",
      "25.000 leads por mês",
      "IA Copiloto v4.2 no tom da marca",
      "Funil com reorganização automática",
      "Automações ilimitadas",
      "WhatsApp, e-mail e webchat",
      "Suporte prioritário",
    ],
  },
  {
    slug: "scale",
    nome: "Scale",
    descricao: "Para operações com múltiplas unidades e SLAs corporativos.",
    precoMensal: "custom",
    precoAnual: "custom",
    cta: "Falar com vendas",
    features: [
      "Usuários ilimitados",
      "Leads ilimitados",
      "SSO, SCIM e trilha de auditoria",
      "Residência de dados dedicada",
      "Ambiente sandbox",
      "SLA 99,95% — CSM dedicado",
    ],
  },
]

function formatPrice(n: number) {
  return n.toLocaleString("pt-BR", { minimumFractionDigits: 0, maximumFractionDigits: 0 })
}

export function PricingCards() {
  const [ciclo, setCiclo] = useState<Ciclo>("anual")

  return (
    <div>
      {/* Toggle */}
      <div className="flex justify-center">
        <div className="relative inline-flex items-center gap-1 rounded-full border border-white/[0.08] bg-white/[0.02] p-1">
          {(["mensal", "anual"] as const).map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCiclo(c)}
              className={cn(
                "relative z-10 rounded-full px-4 py-1.5 text-[12.5px] font-medium transition-colors",
                ciclo === c ? "text-foreground" : "text-muted-foreground hover:text-foreground",
              )}
            >
              {ciclo === c && (
                <motion.span
                  layoutId="pricing-cycle-pill"
                  className="absolute inset-0 -z-10 rounded-full bg-indigo-500/20 ring-1 ring-inset ring-indigo-400/30"
                  transition={{ type: "spring", stiffness: 500, damping: 32 }}
                />
              )}
              <span className="relative">
                {c === "mensal" ? "Mensal" : "Anual"}
                {c === "anual" && (
                  <span className="ml-2 rounded-full bg-emerald-400/15 px-1.5 py-0.5 font-mono text-[10px] text-emerald-300">
                    −20%
                  </span>
                )}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Cards */}
      <div className="mt-10 grid gap-5 lg:grid-cols-3">
        {planos.map((p, i) => {
          const preco = ciclo === "mensal" ? p.precoMensal : p.precoAnual
          const isCustom = preco === "custom"
          return (
            <motion.div
              key={p.slug}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -4 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className={cn(
                "relative flex flex-col rounded-2xl border p-7 transition-[background-color,border-color,box-shadow] duration-300",
                p.destaque
                  ? "border-indigo-400/40 bg-gradient-to-b from-indigo-500/[0.08] to-[#0F1117] shadow-[0_20px_80px_-30px_rgba(99,102,241,0.6)] hover:shadow-[0_30px_100px_-30px_rgba(99,102,241,0.7)]"
                  : "border-white/[0.06] bg-white/[0.02] hover:border-indigo-400/25 hover:bg-white/[0.04]",
              )}
            >
              {p.destaque && (
                <div className="absolute -top-3 left-1/2 flex -translate-x-1/2 items-center gap-1.5 rounded-full border border-indigo-400/40 bg-indigo-500/90 px-3 py-1 text-[11px] font-medium text-white">
                  <Sparkles className="h-3 w-3" />
                  Mais popular
                </div>
              )}

              <div>
                <h3 className="text-[18px] font-semibold text-foreground">{p.nome}</h3>
                <p className="mt-1.5 text-[13px] leading-relaxed text-muted-foreground">
                  {p.descricao}
                </p>
              </div>

              <div className="mt-6 flex items-baseline gap-1">
                <AnimatePresence mode="wait" initial={false}>
                  {isCustom ? (
                    <motion.span
                      key="custom"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.18 }}
                      className="text-[32px] font-semibold tracking-tight text-foreground"
                    >
                      Sob consulta
                    </motion.span>
                  ) : (
                    <motion.div
                      key={ciclo + p.slug}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.18 }}
                      className="flex items-baseline gap-1"
                    >
                      <span className="font-mono text-[14px] text-muted-foreground">R$</span>
                      <span className="font-mono text-[42px] font-semibold leading-none tracking-tight text-foreground">
                        {formatPrice(preco as number)}
                      </span>
                      <span className="text-[13px] text-muted-foreground">/mês</span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
              {!isCustom && ciclo === "anual" && (
                <p className="mt-1 text-[11.5px] text-muted-foreground">
                  Cobrado anualmente. Equivalente a R$ {formatPrice((preco as number) * 12)}/ano.
                </p>
              )}

              <div className="my-6 h-px w-full bg-white/[0.06]" />

              <ul className="flex flex-1 flex-col gap-2.5">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-[13px] text-foreground/90">
                    <span
                      className={cn(
                        "mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full",
                        p.destaque
                          ? "bg-indigo-500/20 text-indigo-300"
                          : "bg-white/[0.05] text-emerald-400",
                      )}
                    >
                      <Check className="h-2.5 w-2.5" strokeWidth={3} />
                    </span>
                    {f}
                  </li>
                ))}
              </ul>

              <div className="mt-7">
                <Button
                  asChild
                  className={cn(
                    "h-10 w-full text-[13px] font-medium transition-colors",
                    p.destaque
                      ? "hover-glow bg-indigo-500 text-white hover:bg-indigo-400 glow-brand"
                      : "border border-white/[0.08] bg-white/[0.02] text-foreground hover:border-white/[0.16] hover:bg-white/[0.05]",
                  )}
                >
                  <Link
                    href={p.slug === "scale" ? "mailto:vendas@leadflow.ai" : "/cadastro"}
                    prefetch={p.slug !== "scale"}
                  >
                    {p.cta}
                  </Link>
                </Button>
              </div>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}
