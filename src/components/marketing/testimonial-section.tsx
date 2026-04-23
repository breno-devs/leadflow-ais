"use client"

import { motion } from "framer-motion"
import { Quote } from "lucide-react"
import { AvatarName } from "@/components/shared/avatar-name"

const depoimentos = [
  {
    texto:
      "Em 90 dias, nosso time comercial passou de 42 para 131 reuniões qualificadas por mês. O LeadFlow nos permitiu escalar sem precisar abrir novas vagas de SDR.",
    nome: "Marina Costa",
    cargo: "Head Comercial, Flowtech Digital",
    metrica: "+211% reuniões",
  },
  {
    texto:
      "O lead scoring contextual mudou a priorização do nosso funil. Hoje abrimos o dashboard, olhamos os cinco primeiros e sabemos exatamente o que trabalhar.",
    nome: "Ricardo Almeida",
    cargo: "CRO, Núcleo Varejo",
    metrica: "3.2x conversão",
  },
  {
    texto:
      "Automatizar cadências no tom da marca era nosso desafio há anos. O Copiloto nos entrega rascunhos prontos que o time só precisa revisar e personalizar.",
    nome: "Juliana Tavares",
    cargo: "Growth Lead, Orbital",
    metrica: "−68% tempo por lead",
  },
]

export function TestimonialSection() {
  return (
    <section className="relative border-t border-white/[0.06] bg-[#0A0C10] py-24">
      <div className="mx-auto w-full max-w-6xl px-5">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl"
        >
          <div className="text-[11px] uppercase tracking-[0.14em] text-indigo-300">Clientes</div>
          <h2 className="mt-3 text-balance text-[32px] font-semibold leading-[1.1] tracking-tight text-gradient md:text-[40px]">
            Resultado medido em pipeline, não em slides.
          </h2>
        </motion.div>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {depoimentos.map((d, i) => (
            <motion.figure
              key={d.nome}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -3 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="flex flex-col rounded-2xl border border-white/[0.06] bg-white/[0.02] p-6 transition-[background-color,border-color,box-shadow] duration-200 hover:border-indigo-400/25 hover:bg-white/[0.035] hover:shadow-[0_20px_60px_-24px_rgba(99,102,241,0.3)]"
            >
              <Quote className="h-5 w-5 text-indigo-300/70" />
              <blockquote className="mt-4 flex-1 text-[14px] leading-relaxed text-foreground/90">
                {d.texto}
              </blockquote>
              <div className="mt-5 inline-flex w-fit items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] text-emerald-300">
                {d.metrica}
              </div>
              <figcaption className="mt-4 flex items-center gap-3 border-t border-white/[0.06] pt-4">
                <AvatarName nome={d.nome} size="md" />
                <div className="min-w-0">
                  <div className="truncate text-[13px] font-medium text-foreground">{d.nome}</div>
                  <div className="truncate text-[11.5px] text-muted-foreground">{d.cargo}</div>
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  )
}
