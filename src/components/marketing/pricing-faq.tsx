"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronDown } from "lucide-react"
import { cn } from "@/lib/utils"

const faq = [
  {
    q: "Como funciona o teste grátis de 14 dias?",
    a: "Você cria uma conta, importa os seus contatos e acessa o plano Pro completo por 14 dias, sem cartão de crédito. Ao final do período, pode continuar no Pro, migrar para o Starter ou encerrar.",
  },
  {
    q: "Posso mudar de plano depois?",
    a: "Sim, a qualquer momento. O upgrade é imediato e proporcional; o downgrade passa a valer no próximo ciclo de cobrança. A migração entre planos preserva todo o histórico de leads e conversas.",
  },
  {
    q: "A IA usa os dados da minha empresa para treinar modelos?",
    a: "Não. Os seus dados não são utilizados para treinamento de modelos. Ficam em residência Brasil (São Paulo), criptografados em repouso e em trânsito, com acesso controlado por RBAC e logs de auditoria.",
  },
  {
    q: "Vocês emitem nota fiscal?",
    a: "Sim. Todos os planos emitem NF-e brasileira. No plano Scale, também suportamos faturamento mensal consolidado e pedido de compra corporativo.",
  },
  {
    q: "E se eu precisar cancelar?",
    a: "Você pode cancelar a qualquer momento pelo painel de configurações. O acesso permanece ativo até o fim do ciclo pago e é possível exportar todos os dados em CSV.",
  },
]

export function PricingFaq() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <div className="mx-auto w-full max-w-3xl">
      <h2 className="text-center text-[28px] font-semibold tracking-tight text-gradient md:text-[32px]">
        Perguntas frequentes
      </h2>
      <p className="mt-3 text-center text-[14px] text-muted-foreground">
        Não encontrou o que precisava?{" "}
        <a href="mailto:contato@leadflow.ai" className="text-indigo-300 hover:text-indigo-200">
          Fale com o time
        </a>
        .
      </p>

      <div className="mt-10 divide-y divide-white/[0.06] overflow-hidden rounded-2xl border border-white/[0.06] bg-white/[0.015]">
        {faq.map((f, i) => {
          const aberto = open === i
          return (
            <div key={f.q}>
              <button
                type="button"
                onClick={() => setOpen(aberto ? null : i)}
                className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left transition-colors hover:bg-white/[0.03] focus-visible:bg-white/[0.03]"
                aria-expanded={aberto}
              >
                <span className="text-[14px] font-medium text-foreground">{f.q}</span>
                <ChevronDown
                  className={cn(
                    "h-4 w-4 shrink-0 text-muted-foreground transition-transform",
                    aberto && "rotate-180 text-indigo-300",
                  )}
                />
              </button>
              <AnimatePresence initial={false}>
                {aberto && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.22, ease: [0.25, 0.46, 0.45, 0.94] }}
                    className="overflow-hidden"
                  >
                    <p className="px-6 pb-5 text-[13.5px] leading-relaxed text-muted-foreground">
                      {f.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )
        })}
      </div>
    </div>
  )
}
