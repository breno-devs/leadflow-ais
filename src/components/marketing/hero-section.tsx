"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowRight, Check, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { MeshBackground } from "@/components/login/mesh-background"

const metrics = [
  { label: "Taxa de conversão", value: "+218%", tone: "text-emerald-300" },
  { label: "Tempo para responder", value: "8s", tone: "text-indigo-300" },
  { label: "Leads qualificados", value: "3.2x", tone: "text-sky-300" },
]

export function HeroSection() {
  return (
    <section id="produto" className="relative isolate overflow-hidden pb-24 pt-20 md:pt-28">
      <MeshBackground />

      <div className="relative mx-auto w-full max-w-6xl px-5">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mx-auto flex max-w-fit items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1 text-[12px] text-muted-foreground backdrop-blur-md"
        >
          <Sparkles className="h-3 w-3 text-indigo-300" />
          <span>
            Novo: <span className="text-foreground">IA Copiloto v4.2</span> com tom de marca
          </span>
          <span className="h-3 w-px bg-white/[0.08]" />
          <Link href="/planos" className="text-indigo-300 hover:text-indigo-200">
            Ver planos
          </Link>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="mx-auto mt-7 max-w-3xl text-balance text-center text-[36px] font-semibold leading-[1.04] tracking-tight text-gradient sm:text-[44px] md:text-[64px]"
        >
          Automatize. Converta. Escale.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mx-auto mt-5 max-w-xl text-balance text-center text-[16px] leading-relaxed text-muted-foreground md:text-[17px]"
        >
          A plataforma de qualificação de leads que times comerciais usam para fechar mais
          negócios com menos operação e mais contexto.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.45 }}
          className="mx-auto mt-8 flex max-w-md flex-col items-center justify-center gap-3 sm:flex-row"
        >
          <Button
            asChild
            className="group hover-glow h-11 w-full gap-2 bg-indigo-500 px-5 text-[14px] font-medium text-white hover:bg-indigo-400 glow-brand sm:w-auto"
          >
            <Link href="/cadastro" prefetch>
              Começar grátis
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </Button>
          <Button
            asChild
            variant="outline"
            className="h-11 w-full border-white/[0.08] bg-white/[0.02] px-5 text-[14px] font-medium text-foreground transition-colors hover:border-white/[0.16] hover:bg-white/[0.05] sm:w-auto"
          >
            <Link href="/planos" prefetch>Ver planos e preços</Link>
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="mx-auto mt-5 flex max-w-md flex-wrap items-center justify-center gap-x-5 gap-y-1.5 text-[12px] text-muted-foreground"
        >
          {["14 dias de Pro grátis", "Sem cartão de crédito", "Cancele quando quiser"].map((i) => (
            <span key={i} className="inline-flex items-center gap-1.5">
              <Check className="h-3 w-3 text-emerald-400" strokeWidth={3} />
              {i}
            </span>
          ))}
        </motion.div>

        {/* Product preview */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="relative mx-auto mt-16 max-w-5xl"
        >
          <div className="absolute -inset-px -top-10 bottom-0 rounded-[28px] bg-gradient-to-b from-indigo-500/20 via-indigo-500/[0.04] to-transparent blur-2xl" />

          <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0F1117] p-1.5 shadow-[0_40px_120px_-40px_rgba(99,102,241,0.4)] sm:p-2">
            <div className="flex h-8 items-center gap-1.5 px-3">
              <span className="h-2.5 w-2.5 rounded-full bg-[#ef4444]/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#f59e0b]/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#22c55e]/70" />
              <span className="ml-3 truncate font-mono text-[11px] text-muted-foreground">
                leadflow.ai/dashboard
              </span>
            </div>

            <div className="grid grid-cols-1 gap-2 rounded-xl bg-[#0A0C10] p-2.5 sm:p-3 md:grid-cols-3">
              {metrics.map((m, i) => (
                <motion.div
                  key={m.label}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.9 + i * 0.1, duration: 0.5 }}
                  className="rounded-lg border border-white/[0.06] bg-white/[0.02] p-4"
                >
                  <div className="text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                    {m.label}
                  </div>
                  <div className={`mt-2 font-mono text-2xl font-semibold ${m.tone}`}>{m.value}</div>
                  <div className="mt-3 h-1 w-full overflow-hidden rounded-full bg-white/[0.05]">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${60 + i * 12}%` }}
                      transition={{ delay: 1.2 + i * 0.1, duration: 1 }}
                      className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-sky-400"
                    />
                  </div>
                </motion.div>
              ))}

              <div className="md:col-span-3">
                <div className="flex items-center justify-between border-b border-white/[0.06] px-3 py-2 text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                  <span>Últimos leads</span>
                  <span className="font-mono text-indigo-300">IA ativa</span>
                </div>
                <div className="divide-y divide-white/[0.04]">
                  {[
                    { n: "Rafaela Mendonça", e: "Flowtech Digital", s: 94, st: "quente", c: "text-emerald-300" },
                    { n: "Pedro Hashimoto", e: "Axel & Co.", s: 76, st: "em análise", c: "text-sky-300" },
                    { n: "Amanda Ribeiro", e: "Núcleo Varejo", s: 68, st: "em análise", c: "text-amber-300" },
                  ].map((l, i) => (
                    <motion.div
                      key={l.n}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 1.1 + i * 0.1 }}
                      className="flex items-center gap-3 px-3 py-2.5 text-[13px]"
                    >
                      <div className="h-7 w-7 shrink-0 rounded-full bg-gradient-to-br from-indigo-500 to-sky-500" />
                      <div className="min-w-0 flex-1">
                        <div className="truncate font-medium text-foreground">{l.n}</div>
                        <div className="truncate text-[11.5px] text-muted-foreground">{l.e}</div>
                      </div>
                      <div className={`font-mono text-[12px] ${l.c}`}>{l.s}</div>
                      <div className="hidden text-[11px] text-muted-foreground md:block">{l.st}</div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
