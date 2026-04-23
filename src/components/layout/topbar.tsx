"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { ChevronRight, LogOut, Search, Settings, User } from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { AvatarName } from "@/components/shared/avatar-name"
import { MobileSidebar } from "@/components/layout/mobile-sidebar"
import { ThemeToggle } from "@/components/layout/theme-toggle"
import { CommandPalette } from "@/components/layout/command-palette"
import { NotificationsPopover } from "@/components/layout/notifications-popover"

const labels: Record<string, string> = {
  dashboard: "Dashboard",
  leads: "Leads",
  settings: "Configurações",
  funil: "Funil",
  relatorios: "Relatórios",
}

function buildCrumbs(pathname: string) {
  const parts = pathname.split("/").filter(Boolean)
  return parts.map((p, i) => {
    const href = "/" + parts.slice(0, i + 1).join("/")
    const label = labels[p] ?? decodeURIComponent(p)
    return { href, label }
  })
}

function openCommand() {
  window.dispatchEvent(new CustomEvent("leadflow:open-command"))
}

export function Topbar() {
  const pathname = usePathname()
  const crumbs = buildCrumbs(pathname)
  const currentCrumb = crumbs[crumbs.length - 1]

  return (
    <header className="sticky top-0 z-30 flex h-14 items-center gap-2 border-b border-hairline bg-background/80 px-3 backdrop-blur-md sm:gap-3 sm:px-4 md:px-6">
      <MobileSidebar />

      {/* Mobile: single current label */}
      {currentCrumb && (
        <div className="flex min-w-0 items-center md:hidden">
          <span className="truncate text-[14px] font-medium text-foreground">
            {currentCrumb.label}
          </span>
        </div>
      )}

      {/* Desktop: breadcrumbs */}
      <nav
        className="hidden min-w-0 items-center gap-1.5 text-[13px] md:flex"
        aria-label="Breadcrumb"
      >
        {crumbs.map((c, i) => (
          <div key={c.href} className="flex min-w-0 items-center gap-1.5">
            {i > 0 && <ChevronRight className="h-3.5 w-3.5 shrink-0 text-muted-foreground/60" />}
            <Link
              href={c.href}
              prefetch
              className={
                i === crumbs.length - 1
                  ? "truncate font-medium text-foreground"
                  : "truncate text-muted-foreground transition-colors hover:text-foreground"
              }
            >
              {c.label}
            </Link>
          </div>
        ))}
      </nav>

      <div className="ml-auto flex shrink-0 items-center gap-1.5 sm:gap-2">
        <button
          type="button"
          aria-label="Abrir busca rápida"
          onClick={openCommand}
          className="hidden h-9 items-center gap-2 rounded-lg border border-hairline bg-surface-muted px-3 text-[13px] text-muted-foreground transition-colors hover:bg-accent hover:text-foreground md:inline-flex"
        >
          <Search className="h-3.5 w-3.5" />
          <span>Buscar...</span>
          <kbd className="ml-2 rounded border border-hairline bg-surface px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">
            ⌘K
          </kbd>
        </button>

        {/* Mobile-only compact search trigger */}
        <button
          type="button"
          aria-label="Abrir busca rápida"
          onClick={openCommand}
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-hairline bg-surface-muted text-foreground transition-colors hover:bg-accent md:hidden"
        >
          <Search className="h-4 w-4" />
        </button>

        <ThemeToggle />

        <NotificationsPopover />

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button
              type="button"
              aria-label="Menu da conta"
              className="flex items-center gap-2 rounded-lg border border-hairline bg-surface-muted p-1 transition-colors hover:bg-accent sm:pr-2"
            >
              <AvatarName nome="Marina Costa" size="sm" />
              <span className="hidden text-[13px] font-medium text-foreground sm:inline md:inline">
                Marina
              </span>
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            align="end"
            sideOffset={6}
            className="w-56 border-hairline bg-popover/95 backdrop-blur-md"
          >
            <DropdownMenuLabel className="text-muted-foreground">Minha conta</DropdownMenuLabel>
            <DropdownMenuSeparator className="bg-border" />
            <DropdownMenuItem>
              <User className="mr-2 h-3.5 w-3.5" /> Perfil
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link href="/dashboard/settings">
                <Settings className="mr-2 h-3.5 w-3.5" /> Configurações
              </Link>
            </DropdownMenuItem>
            <DropdownMenuSeparator className="bg-border" />
            <DropdownMenuItem asChild className="text-destructive focus:text-destructive">
              <Link href="/login">
                <LogOut className="mr-2 h-3.5 w-3.5" /> Sair
              </Link>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <CommandPalette />
    </header>
  )
}
