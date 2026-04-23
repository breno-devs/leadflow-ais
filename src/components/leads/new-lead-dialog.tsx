"use client"

import { useState, type FormEvent } from "react"
import { toast } from "sonner"
import { Plus, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

const origens = ["Instagram", "LinkedIn", "Google Ads", "Indicação", "Site", "WhatsApp"]

export function NewLeadDialog() {
  const [open, setOpen] = useState(false)
  const [loading, setLoading] = useState(false)

  function onSubmit(e: FormEvent) {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      setOpen(false)
      toast.success("Lead criado com sucesso", {
        description: "Adicionado ao funil como Novo. A IA começará a qualificar em instantes.",
      })
    }, 1000)
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="h-9 bg-indigo-500 text-[12.5px] text-white hover:bg-indigo-400 glow-brand">
          <Plus className="mr-1.5 h-3.5 w-3.5" /> Novo lead
        </Button>
      </DialogTrigger>
      <DialogContent className="mx-auto w-[calc(100vw-2rem)] max-w-[440px] border-white/[0.08] bg-[#0F1117]/95 backdrop-blur-xl sm:w-full">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-[16px]">
            <Sparkles className="h-4 w-4 text-indigo-300" />
            Novo lead
          </DialogTitle>
          <DialogDescription>Preencha os dados abaixo. A IA qualificará automaticamente.</DialogDescription>
        </DialogHeader>
        <form onSubmit={onSubmit} className="space-y-3.5">
          <div>
            <label className="mb-1.5 block text-[12px] font-medium text-muted-foreground">Nome completo</label>
            <Input
              required
              placeholder="Ex: Fernanda Gouveia"
              className="h-9 border-white/[0.08] bg-white/[0.02] text-[13px]"
            />
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-[12px] font-medium text-muted-foreground">Telefone</label>
              <Input
                required
                placeholder="(11) 98765-4321"
                className="h-9 border-white/[0.08] bg-white/[0.02] text-[13px] font-mono"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-[12px] font-medium text-muted-foreground">Email</label>
              <Input
                required
                type="email"
                placeholder="email@empresa.com"
                className="h-9 border-white/[0.08] bg-white/[0.02] text-[13px]"
              />
            </div>
          </div>
          <div>
            <label className="mb-1.5 block text-[12px] font-medium text-muted-foreground">Origem</label>
            <Select defaultValue="Instagram">
              <SelectTrigger className="h-9 border-white/[0.08] bg-white/[0.02] text-[13px]">
                <SelectValue placeholder="Selecione a origem" />
              </SelectTrigger>
              <SelectContent className="border-white/[0.08] bg-[#0F1117]">
                {origens.map((o) => (
                  <SelectItem key={o} value={o}>
                    {o}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div>
            <label className="mb-1.5 block text-[12px] font-medium text-muted-foreground">Observações</label>
            <Textarea
              rows={3}
              placeholder="Contexto do primeiro contato, interesse principal, etc."
              className="resize-none border-white/[0.08] bg-white/[0.02] text-[13px]"
            />
          </div>
          <DialogFooter className="mt-2 flex-col-reverse gap-2 sm:flex-row">
            <Button
              type="button"
              variant="outline"
              onClick={() => setOpen(false)}
              className="h-9 w-full border-white/[0.08] bg-white/[0.02] hover:bg-white/[0.05] sm:w-auto"
            >
              Cancelar
            </Button>
            <Button
              type="submit"
              disabled={loading}
              className="h-9 w-full bg-indigo-500 text-white hover:bg-indigo-400 glow-brand sm:w-auto"
            >
              {loading ? "Criando..." : "Criar lead"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
