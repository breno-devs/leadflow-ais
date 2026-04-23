"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { motion } from "framer-motion"
import { BarChart2, Filter, LayoutDashboard, Settings, Users, Sparkles } from "lucide-react"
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

export function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className="sticky top-0 hidden h-screen w-[240px] shrink-0 border-r border-hairline bg-surface/80 backdrop-blur-md md:flex md:flex-col">
      <div className="flex h-14 items-center border-b border-white/[0.06] px-4">
        <Logo />
      </div>

      <nav className="flex-1 space-y-1 p-3">
        {nav.map((item) => {
          const active =
            item.href === "/dashboard" ? pathname === "/dashboard" : pathname.startsWith(item.href)
          const Icon = item.icon
          return (
            <Link
              key={item.href}
              href={item.href}
              prefetch
              className={cn(
                "group relative flex items-center gap-3 rounded-lg px-3 py-2 text-[13px] font-medium transition-colors",
                active ? "text-foreground" : "text-muted-foreground hover:text-foreground",
              )}
            >
              {active && (
                <motion.span
                  layoutId="sidebar-active-pill"
                  className="absolute inset-0 rounded-lg bg-white/[0.04] ring-1 ring-inset ring-white/[0.06]"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                />
              )}
              {active && (
                <motion.span
                  layoutId="sidebar-active-bar"
                  className="absolute right-0 top-1/2 h-5 w-[2px] -translate-y-1/2 rounded-l-full bg-indigo-400 shadow-[0_0_12px_rgba(99,102,241,0.7)]"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                />
              )}
              <Icon
                className={cn(
                  "relative h-[17px] w-[17px] transition-transform group-hover:scale-110",
                  active ? "text-indigo-300" : "text-muted-foreground",
                )}
              />
              <span className="relative">{item.label}</span>
            </Link>
          )
        })}
      </nav>

      <div className="border-t border-white/[0.06] p-3">
        <div className="mb-2 flex items-center gap-2 rounded-lg bg-white/[0.02] p-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-md bg-indigo-500/15 text-indigo-300">
            <Sparkles className="h-3.5 w-3.5" />
          </div>
          <div className="min-w-0 flex-1 text-[11px] leading-tight">
            <div className="font-medium text-foreground">1.284 de 2.000 leads</div>
            <div className="text-muted-foreground">este mês</div>
          </div>
        </div>
        <div className="flex items-center gap-2.5 rounded-lg p-2">
          <AvatarName nome="Marina Costa" size="md" />
          <div className="min-w-0 flex-1">
            <div className="truncate text-[13px] font-medium text-foreground">Marina Costa</div>
            <div className="flex items-center gap-1.5">
              <span className="inline-flex items-center rounded-full border border-indigo-400/30 bg-indigo-500/10 px-1.5 py-0.5 text-[10px] font-medium text-indigo-300">
                Pro
              </span>
            </div>
          </div>
        </div>
      </div>
    </aside>
  )
}
