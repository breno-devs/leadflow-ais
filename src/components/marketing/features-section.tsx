"use client"

import { motion } from "framer-motion"
import { Bot, BarChart3, GitBranch, Shield, Zap, MessageSquare } from "lucide-react"

const features = [
  {
    icon: Bot,
    title: "IA Copiloto no tom da marca",
    desc: "Respostas sugeridas a partir do seu vocabulário, ICP e playbook — revisadas pelo time antes do envio.",
  },
  {
    icon: BarChart3,
    title: "Lead scoring contextual",
    desc: "Cada lead recebe um score de 0 a 100 com base em sinais de intenção, encaixe e engajamento.",
  },
  {
    icon: GitBranch,
    title: "Funil que aprende sozinho",
    desc: "O pipeline reorganiza etapas e prioridades conforme os padrões reais de fechamento e abandono.",
  },
  {
    icon: MessageSquare,
    title: "Conversas unificadas",
    desc: "WhatsApp, e-mail, Instagram e webchat em uma caixa de entrada única, com threads priorizadas.",
  },
  {
    icon: Zap,
    title: "Automações sem código",
    desc: "Monte cadências, webhooks e rotinas de follow-up com gatilhos visuais de arrastar e soltar.",
  },
  {
    icon: Shield,
    title: "LGPD e SOC 2 por padrão",
    desc: "Criptografia em repouso e trânsito, logs de auditoria e residência de dados em São Paulo.",
  },
]

export function FeaturesSection() {
  return (
    <section className="relative border-t border-white/[0.06] bg-[#0A0C10] py-24">
      <div className="mx-auto w-full max-w-6xl px-5">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl"
        >
          <div className="text-[11px] uppercase tracking-[0.14em] text-indigo-300">Plataforma</div>
          <h2 className="mt-3 text-balance text-[32px] font-semibold leading-[1.1] tracking-tight text-gradient md:text-[44px]">
            O que o seu time comercial precisa, em um único lugar.
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">
            Seis módulos integrados que substituem planilhas, scripts e ferramentas soltas —
            com dados sincronizados e sem integrações frágeis.
          </p>
        </motion.div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <motion.article
              key={f.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -3 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: i * 0.06 }}
              className="group relative overflow-hidden rounded-2xl border border-white/[0.06] bg-white/[0.02] p-6 transition-[background-color,border-color,box-shadow] duration-200 hover:border-indigo-400/25 hover:bg-white/[0.035] hover:shadow-[0_20px_60px_-24px_rgba(99,102,241,0.35)]"
            >
              <div className="absolute -top-10 -right-10 h-32 w-32 rounded-full bg-indigo-500/10 blur-3xl opacity-0 transition-opacity group-hover:opacity-100" />
              <div className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-indigo-400/25 bg-indigo-500/10">
                <f.icon className="h-4 w-4 text-indigo-300" />
              </div>
              <h3 className="relative mt-5 text-[15px] font-semibold text-foreground">{f.title}</h3>
              <p className="relative mt-2 text-[13.5px] leading-relaxed text-muted-foreground">
                {f.desc}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
