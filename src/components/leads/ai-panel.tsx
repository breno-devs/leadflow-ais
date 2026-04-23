"use client"

import { useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { Copy, Loader2, PenSquare, Send, Sparkles } from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { useTypewriter } from "@/hooks/use-typewriter"
import type { Lead } from "@/lib/types"

type State = "idle" | "loading" | "done"

function respostaFor(lead: Lead) {
  return [
    `Olá ${lead.nome.split(" ")[0]}, tudo bem?`,
    ``,
    `Continuando nossa conversa sobre o ${lead.observacoes.toLowerCase().includes("pro") ? "Plano Pro" : "plano ideal para vocês"}, separei um panorama rápido que acho que vai ajudar na decisão.`,
    ``,
    `Pelo que conversamos, a ${lead.empresa} se beneficiaria principalmente de:`,
    `• Automação da qualificação inicial — economiza ~12h/semana do time comercial`,
    `• Respostas contextuais via WhatsApp em até 30 segundos, mantendo o tom da marca`,
    `• Integração direta com o CRM que vocês já usam, sem migração`,
    ``,
    `Posso reservar 20 minutos amanhã às 14h para uma demo focada no seu caso? Já monto os exemplos com dados da ${lead.empresa} para a reunião ser objetiva.`,
    ``,
    `Abraço,`,
    `Marina — LeadFlow AI`,
  ].join("\n")
}

export function AIPanel({ lead }: { lead: Lead }) {
  const [state, setState] = useState<State>("idle")
  const [contexto, setContexto] = useState(
    `Lead entrou em contato ontem via ${lead.origem}. Interesse confirmado em demo. Pedir agendamento para esta semana.`,
  )

  const resposta = respostaFor(lead)
  const { display, done } = useTypewriter(resposta, 12, state !== "idle")
  const showingText = state === "loading" ? "" : display

  function handleGerar() {
    setState("loading")
    setTimeout(() => setState("done"), 1400)
  }

  function handleReset() {
    setState("idle")
  }

  return (
    <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-5 backdrop-blur-md">
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-indigo-400/30 bg-indigo-500/10 glow-brand">
            <Sparkles className="h-4 w-4 text-indigo-300" />
          </div>
          <div>
            <h3 className="text-[14px] font-semibold text-foreground">Assistente LeadFlow IA</h3>
            <div className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute h-1.5 w-1.5 animate-ping rounded-full bg-[#22C55E]/70" />
                <span className="relative h-1.5 w-1.5 rounded-full bg-[#22C55E]" />
              </span>
              Online — GPT-5 via AI Gateway
            </div>
          </div>
        </div>
        {state !== "idle" && (
          <button
            type="button"
            onClick={handleReset}
            className="text-[11px] text-muted-foreground hover:text-foreground"
          >
            Nova resposta
          </button>
        )}
      </div>

      <label className="mb-1.5 block text-[12px] font-medium text-muted-foreground">
        Contexto do atendimento
      </label>
      <Textarea
        value={contexto}
        onChange={(e) => setContexto(e.target.value)}
        rows={3}
        disabled={state !== "idle"}
        placeholder="Descreva o contexto do atendimento..."
        className="resize-none border-white/[0.08] bg-white/[0.02] text-[13px]"
      />

      <motion.div whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.98 }} className="mt-3">
        <Button
          onClick={handleGerar}
          disabled={state === "loading"}
          className="h-10 w-full bg-indigo-500 text-white hover:bg-indigo-400 glow-brand disabled:opacity-80"
        >
          <AnimatePresence mode="wait" initial={false}>
            {state === "loading" ? (
              <motion.span
                key="l"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="inline-flex items-center gap-2"
              >
                <Loader2 className="h-4 w-4 animate-spin" />
                Analisando lead...
              </motion.span>
            ) : (
              <motion.span
                key="i"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="inline-flex items-center gap-2"
              >
                <Sparkles className="h-3.5 w-3.5" />
                {state === "done" ? "Regenerar resposta" : "Gerar resposta com IA"}
              </motion.span>
            )}
          </AnimatePresence>
        </Button>
      </motion.div>

      <AnimatePresence>
        {state !== "idle" && (
          <motion.div
            initial={{ opacity: 0, height: 0, marginTop: 0 }}
            animate={{ opacity: 1, height: "auto", marginTop: 16 }}
            exit={{ opacity: 0, height: 0, marginTop: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="rounded-xl border border-indigo-400/20 bg-indigo-500/[0.04] p-4">
              <pre className="font-sans whitespace-pre-wrap text-[13px] leading-relaxed text-foreground/90">
                {showingText}
                {!done && state === "done" && (
                  <span className="inline-block h-3.5 w-[2px] translate-y-0.5 animate-pulse bg-indigo-300" />
                )}
              </pre>
            </div>

            <AnimatePresence>
              {done && (
                <motion.div
                  initial="initial"
                  animate="animate"
                  variants={{ animate: { transition: { staggerChildren: 0.08 } } }}
                  className="mt-3 flex flex-wrap items-center gap-2"
                >
                  {[
                    {
                      label: "Copiar",
                      icon: Copy,
                      onClick: () => {
                        navigator.clipboard.writeText(resposta)
                        toast.success("Copiado", { description: "Resposta copiada para a área de transferência." })
                      },
                      primary: false,
                    },
                    { label: "Editar", icon: PenSquare, onClick: () => toast.info("Editor inline em breve"), primary: false },
                    {
                      label: "Enviar",
                      icon: Send,
                      onClick: () => {
                        toast.loading("Enviando mensagem...", { id: "send" })
                        setTimeout(
                          () =>
                            toast.success("Mensagem enviada!", {
                              id: "send",
                              description: `Entregue a ${lead.nome} via WhatsApp.`,
                            }),
                          900,
                        )
                      },
                      primary: true,
                    },
                  ].map((b) => (
                    <motion.button
                      key={b.label}
                      variants={{
                        initial: { opacity: 0, y: 6 },
                        animate: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 260 } },
                      }}
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.96 }}
                      type="button"
                      onClick={b.onClick}
                      className={
                        b.primary
                          ? "inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded-lg bg-indigo-500 px-3 text-[12px] font-medium text-white transition-colors hover:bg-indigo-400 glow-brand sm:ml-auto sm:flex-none"
                          : "inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded-lg border border-white/[0.08] bg-white/[0.02] px-3 text-[12px] text-foreground transition-colors hover:bg-white/[0.05] sm:flex-none"
                      }
                    >
                      <b.icon className="h-3.5 w-3.5" />
                      {b.label}
                    </motion.button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
