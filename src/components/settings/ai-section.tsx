"use client"

import { useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { Eye, EyeOff, Sparkles } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Slider } from "@/components/ui/slider"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Button } from "@/components/ui/button"

const modelos = [
  { id: "gpt-5-mini", label: "GPT-5 Mini — rápido e barato" },
  { id: "claude-opus-4.6", label: "Claude Opus 4.6 — raciocínio profundo" },
  { id: "gemini-3-flash", label: "Gemini 3 Flash — multimodal" },
]

export function AISection() {
  const [mostrarKey, setMostrarKey] = useState(false)
  const [temperatura, setTemperatura] = useState([0.7])

  return (
    <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-6 backdrop-blur-md">
      <div className="flex items-center gap-2.5">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-indigo-400/30 bg-indigo-500/10 glow-brand">
          <Sparkles className="h-4 w-4 text-indigo-300" />
        </div>
        <div>
          <h2 className="text-[18px] font-semibold text-foreground">Integração IA</h2>
          <p className="text-[13px] text-muted-foreground">
            Configure o modelo, a API key e o prompt base usado pela IA para qualificar leads.
          </p>
        </div>
      </div>

      <div className="mt-6 space-y-5">
        <div>
          <label className="mb-1.5 block text-[12px] font-medium text-muted-foreground">API Key</label>
          <div className="relative">
            <Input
              type={mostrarKey ? "text" : "password"}
              defaultValue="sk_live_lf_9k3x2p8n7q4r6m5t1k9z"
              className="h-9 border-white/[0.08] bg-white/[0.02] pr-10 font-mono text-[13px]"
            />
            <button
              type="button"
              onClick={() => setMostrarKey((v) => !v)}
              className="absolute right-1.5 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-md text-muted-foreground hover:bg-white/[0.04] hover:text-foreground"
              aria-label={mostrarKey ? "Ocultar" : "Revelar"}
            >
              <AnimatePresence mode="wait" initial={false}>
                {mostrarKey ? (
                  <motion.span
                    key="off"
                    initial={{ opacity: 0, rotate: -90 }}
                    animate={{ opacity: 1, rotate: 0 }}
                    exit={{ opacity: 0, rotate: 90 }}
                  >
                    <EyeOff className="h-3.5 w-3.5" />
                  </motion.span>
                ) : (
                  <motion.span
                    key="on"
                    initial={{ opacity: 0, rotate: 90 }}
                    animate={{ opacity: 1, rotate: 0 }}
                    exit={{ opacity: 0, rotate: -90 }}
                  >
                    <Eye className="h-3.5 w-3.5" />
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </div>
        </div>

        <div>
          <label className="mb-1.5 block text-[12px] font-medium text-muted-foreground">Modelo</label>
          <Select defaultValue="gpt-5-mini">
            <SelectTrigger className="h-9 border-white/[0.08] bg-white/[0.02] text-[13px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="border-white/[0.08] bg-[#0F1117]">
              {modelos.map((m) => (
                <SelectItem key={m.id} value={m.id}>
                  {m.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div>
          <div className="mb-2 flex items-center justify-between">
            <label className="text-[12px] font-medium text-muted-foreground">
              Temperatura do modelo
            </label>
            <span className="rounded-md bg-white/[0.04] px-1.5 py-0.5 font-mono text-[11px] text-indigo-300">
              {temperatura[0].toFixed(2)}
            </span>
          </div>
          <Slider value={temperatura} onValueChange={setTemperatura} min={0} max={1} step={0.05} />
          <div className="mt-1.5 flex justify-between text-[10.5px] text-muted-foreground">
            <span>Preciso</span>
            <span>Criativo</span>
          </div>
        </div>

        <div>
          <label className="mb-1.5 block text-[12px] font-medium text-muted-foreground">
            Prompt base do sistema
          </label>
          <Textarea
            rows={5}
            defaultValue="Você é Marina, SDR sênior da LeadFlow AI. Fale em PT-BR, tom consultivo e direto. Sempre referencie o contexto e as dores específicas do lead. Nunca prometa resultados, use dados. Termine sugerindo um próximo passo concreto (demo, call de 20 min, envio de material)."
            className="resize-none border-white/[0.08] bg-white/[0.02] font-mono text-[12px] leading-relaxed"
          />
        </div>

        <div className="flex items-center justify-end">
          <Button className="h-9 bg-indigo-500 text-white hover:bg-indigo-400 glow-brand">
            Salvar configurações
          </Button>
        </div>
      </div>
    </div>
  )
}
