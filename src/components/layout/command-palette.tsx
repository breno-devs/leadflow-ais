"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import {
  BarChart2,
  Filter,
  LayoutDashboard,
  LogOut,
  Settings,
  Sparkles,
  Users,
  Plus,
  Download,
  FileText,
  Moon,
  Sun,
} from "lucide-react"
import { useTheme } from "next-themes"
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command"

export function CommandPalette() {
  const [open, setOpen] = useState(false)
  const router = useRouter()
  const { theme, setTheme } = useTheme()

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if ((e.key === "k" || e.key === "K") && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        setOpen((v) => !v)
      }
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [])

  useEffect(() => {
    function openHandler() {
      setOpen(true)
    }
    window.addEventListener("leadflow:open-command", openHandler)
    return () => window.removeEventListener("leadflow:open-command", openHandler)
  }, [])

  function run(action: () => void) {
    setOpen(false)
    // defer to allow dialog close animation
    setTimeout(action, 60)
  }

  return (
    <CommandDialog
      open={open}
      onOpenChange={setOpen}
      title="Busca rápida"
      description="Navegue, crie leads ou alterne o tema"
    >
      <CommandInput placeholder="Pesquisar páginas, ações, atalhos..." />
      <CommandList>
        <CommandEmpty>Nenhum resultado encontrado.</CommandEmpty>
        <CommandGroup heading="Navegar">
          <CommandItem onSelect={() => run(() => router.push("/dashboard"))}>
            <LayoutDashboard className="mr-2 h-3.5 w-3.5" />
            Dashboard
          </CommandItem>
          <CommandItem onSelect={() => run(() => router.push("/dashboard/leads"))}>
            <Users className="mr-2 h-3.5 w-3.5" />
            Leads
          </CommandItem>
          <CommandItem onSelect={() => run(() => router.push("/dashboard/funil"))}>
            <Filter className="mr-2 h-3.5 w-3.5" />
            Funil
          </CommandItem>
          <CommandItem onSelect={() => run(() => router.push("/dashboard/relatorios"))}>
            <BarChart2 className="mr-2 h-3.5 w-3.5" />
            Relatórios
          </CommandItem>
          <CommandItem onSelect={() => run(() => router.push("/dashboard/settings"))}>
            <Settings className="mr-2 h-3.5 w-3.5" />
            Configurações
          </CommandItem>
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Ações">
          <CommandItem onSelect={() => run(() => router.push("/dashboard/leads"))}>
            <Plus className="mr-2 h-3.5 w-3.5" />
            Criar novo lead
          </CommandItem>
          <CommandItem onSelect={() => run(() => {})}>
            <Sparkles className="mr-2 h-3.5 w-3.5" />
            Gerar insights com IA
          </CommandItem>
          <CommandItem onSelect={() => run(() => {})}>
            <Download className="mr-2 h-3.5 w-3.5" />
            Exportar relatório
          </CommandItem>
          <CommandItem onSelect={() => run(() => router.push("/termos"))}>
            <FileText className="mr-2 h-3.5 w-3.5" />
            Ver termos de uso
          </CommandItem>
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Tema">
          <CommandItem onSelect={() => run(() => setTheme(theme === "dark" ? "light" : "dark"))}>
            {theme === "dark" ? (
              <Sun className="mr-2 h-3.5 w-3.5" />
            ) : (
              <Moon className="mr-2 h-3.5 w-3.5" />
            )}
            Alternar para tema {theme === "dark" ? "claro" : "escuro"}
          </CommandItem>
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Conta">
          <CommandItem onSelect={() => run(() => router.push("/login"))}>
            <LogOut className="mr-2 h-3.5 w-3.5" />
            Sair
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  )
}
