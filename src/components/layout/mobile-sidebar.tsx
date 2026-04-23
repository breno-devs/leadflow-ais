"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useRef, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import {
  BarChart2,
  Filter,
  LayoutDashboard,
  LogOut,
  Menu,
  Settings,
  Sparkles,
  Users,
  X,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { Logo } from "@/components/shared/logo"
import { AvatarName } from "@/components/shared/avatar-name"

const nav = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/dashboard/leads", label: "Leads", icon: Users },
  { href: "/dashboard/funil", label: "Funil", icon: Filter },
  { href: "/dashboard/relatorios", label: "Relatórios", icon: BarChart2 },
  { href: "/dashboard/settings", label: "Configurações", icon: Settings },
]

export function MobileSidebar() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const closeBtnRef = useRef<HTMLButtonElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!open) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"

    const focusTimer = window.setTimeout(() => closeBtnRef.current?.focus(), 80)

    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false)
    }
    window.addEventListener("keydown", onKey)

    return () => {
      document.body.style.overflow = previousOverflow
      window.clearTimeout(focusTimer)
      window.removeEventListener("keydown", onKey)
      triggerRef.current?.focus()
    }
  }, [open])

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen(true)}
        className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.06] bg-white/[0.02] text-foreground transition-colors hover:bg-white/[0.05] md:hidden"
        aria-label="Abrir menu de navegação"
        aria-expanded={open}
        aria-controls="mobile-dashboard-drawer"
      >
        <Menu className="h-4 w-4" />
      </button>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setOpen(false)}
              aria-hidden="true"
              className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm md:hidden"
            />
            <motion.aside
              id="mobile-dashboard-drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Menu de navegação"
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 34 }}
              className="fixed left-0 top-0 z-50 flex h-[100dvh] w-[min(88vw,300px)] flex-col overscroll-contain border-r border-hairline bg-surface shadow-[0_0_60px_rgba(0,0,0,0.5)] md:hidden"
            >
              {/* Header — fixed at top */}
              <div
                className="flex h-14 shrink-0 items-center justify-between border-b border-white/[0.06] px-4"
                style={{ paddingTop: "env(safe-area-inset-top)" }}
              >
                <Logo />
                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={() => setOpen(false)}
                  className="flex h-9 w-9 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-white/[0.05] hover:text-foreground"
                  aria-label="Fechar menu"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Scrollable middle */}
              <div className="min-h-0 flex-1 overflow-y-auto thin-scrollbar">
                <nav
                  className="flex flex-col gap-1 p-3"
                  aria-label="Navegação principal"
                >
                  {nav.map((item) => {
                    const active =
                      item.href === "/dashboard"
                        ? pathname === "/dashboard"
                        : pathname.startsWith(item.href)
                    const Icon = item.icon
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        prefetch
                        onClick={() => setOpen(false)}
                        aria-current={active ? "page" : undefined}
                        className={cn(
                          "flex items-center gap-3 rounded-lg px-3 py-2.5 text-[14px] font-medium transition-colors",
                          active
                            ? "bg-white/[0.05] text-foreground ring-1 ring-inset ring-white/[0.08]"
                            : "text-muted-foreground hover:bg-white/[0.03] hover:text-foreground",
                        )}
                      >
                        <Icon
                          className={cn(
                            "h-[17px] w-[17px] shrink-0",
                            active ? "text-indigo-300" : "text-muted-foreground",
                          )}
                        />
                        <span className="truncate">{item.label}</span>
                      </Link>
                    )
                  })}
                </nav>
              </div>

              {/* Footer — fixed at bottom */}
              <div
                className="shrink-0 border-t border-white/[0.06] p-3"
                style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}
              >
                <div className="mb-3 flex items-center gap-2 rounded-lg bg-white/[0.02] p-2.5">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-indigo-500/15 text-indigo-300">
                    <Sparkles className="h-3.5 w-3.5" />
                  </div>
                  <div className="min-w-0 flex-1 text-[11.5px] leading-tight">
                    <div className="truncate font-medium text-foreground">1.284 de 2.000 leads</div>
                    <div className="text-muted-foreground">este mês</div>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 rounded-lg p-1.5">
                  <AvatarName nome="Marina Costa" size="md" />
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-[13px] font-medium text-foreground">
                      Marina Costa
                    </div>
                    <span className="inline-flex items-center rounded-full border border-indigo-400/30 bg-indigo-500/10 px-1.5 py-0.5 text-[10px] font-medium text-indigo-300">
                      Pro
                    </span>
                  </div>
                  <Link
                    href="/login"
                    aria-label="Sair"
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-white/[0.05] hover:text-foreground"
                  >
                    <LogOut className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
