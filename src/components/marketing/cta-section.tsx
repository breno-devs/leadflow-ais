"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export function CtaSection() {
  return (
    <section className="relative border-t border-white/[0.06] bg-[#0A0C10] py-24">
      <div className="mx-auto w-full max-w-6xl px-5">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-3xl border border-white/[0.08] bg-gradient-to-br from-indigo-500/[0.12] via-[#0F1117] to-[#0F1117] p-10 md:p-14"
        >
          <div className="absolute -top-40 -right-20 h-[360px] w-[360px] rounded-full bg-indigo-500/25 blur-[120px]" />
          <div className="absolute -bottom-40 -left-20 h-[280px] w-[280px] rounded-full bg-sky-500/15 blur-[120px]" />

          <div className="relative mx-auto max-w-2xl text-center">
            <h2 className="text-balance text-[32px] font-semibold leading-[1.1] tracking-tight text-gradient md:text-[44px]">
              Pronto para escalar o seu pipeline?
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-[15px] leading-relaxed text-muted-foreground">
              Crie a sua conta, importe os seus contatos e comece a qualificar leads no mesmo
              dia — sem configuração complexa.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button
                asChild
                className="group hover-glow h-11 w-full gap-2 bg-indigo-500 px-6 text-[14px] font-medium text-white hover:bg-indigo-400 glow-brand sm:w-auto"
              >
                <Link href="/cadastro" prefetch>
                  Começar grátis
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                className="h-11 w-full border-white/[0.08] bg-white/[0.02] px-6 text-[14px] font-medium text-foreground transition-colors hover:border-white/[0.16] hover:bg-white/[0.05] sm:w-auto"
              >
                <Link href="/planos" prefetch>Comparar planos</Link>
              </Button>
            </div>
            <p className="mt-5 text-[12px] text-muted-foreground">
              14 dias de Pro grátis · sem cartão de crédito · cancele quando quiser
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
