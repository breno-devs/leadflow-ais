"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Camera, Loader2 } from "lucide-react"
import { toast } from "sonner"
import { AvatarName } from "@/components/shared/avatar-name"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export function ProfileSection() {
  const [saving, setSaving] = useState(false)

  function onSave() {
    setSaving(true)
    setTimeout(() => {
      setSaving(false)
      toast.success("Perfil atualizado", { description: "Suas informações foram salvas." })
    }, 900)
  }

  return (
    <div className="space-y-5">
      <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-6 backdrop-blur-md">
        <div>
          <h2 className="text-[18px] font-semibold text-foreground">Perfil</h2>
          <p className="mt-0.5 text-[13px] text-muted-foreground">
            Atualize suas informações pessoais e como você aparece no LeadFlow.
          </p>
        </div>

        <div className="mt-6 flex items-center gap-4">
          <div className="relative">
            <AvatarName nome="Marina Costa" size="xl" />
            <button
              type="button"
              className="absolute -bottom-1 -right-1 flex h-7 w-7 items-center justify-center rounded-full border border-white/[0.1] bg-[#0F1117] text-foreground hover:bg-white/[0.08]"
              aria-label="Trocar foto"
            >
              <Camera className="h-3.5 w-3.5" />
            </button>
          </div>
          <div>
            <p className="text-[13px] font-medium text-foreground">Marina Costa</p>
            <p className="text-[12px] text-muted-foreground">PNG ou JPG até 2MB</p>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-[12px] font-medium text-muted-foreground">Nome completo</label>
            <Input
              defaultValue="Marina Costa"
              className="h-9 border-white/[0.08] bg-white/[0.02] text-[13px]"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-[12px] font-medium text-muted-foreground">Email</label>
            <Input
              defaultValue="marina.costa@leadflow.ai"
              className="h-9 border-white/[0.08] bg-white/[0.02] text-[13px]"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-[12px] font-medium text-muted-foreground">Cargo</label>
            <Input
              defaultValue="Head of Sales"
              className="h-9 border-white/[0.08] bg-white/[0.02] text-[13px]"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-[12px] font-medium text-muted-foreground">Telefone</label>
            <Input
              defaultValue="(11) 98234-5671"
              className="h-9 border-white/[0.08] bg-white/[0.02] font-mono text-[13px]"
            />
          </div>
        </div>

        <div className="mt-6 flex items-center justify-end gap-2">
          <Button variant="outline" className="h-9 border-white/[0.08] bg-white/[0.02] hover:bg-white/[0.05]">
            Cancelar
          </Button>
          <motion.div whileHover={{ scale: saving ? 1 : 1.02 }} whileTap={{ scale: saving ? 1 : 0.97 }}>
            <Button
              onClick={onSave}
              disabled={saving}
              className="h-9 bg-indigo-500 text-white hover:bg-indigo-400 glow-brand"
            >
              {saving ? (
                <span className="inline-flex items-center gap-2">
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  Salvando...
                </span>
              ) : (
                "Salvar alterações"
              )}
            </Button>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
