"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Bell, CreditCard, Sparkles, User } from "lucide-react"
import type { LucideIcon } from "lucide-react"
import { cn } from "@/lib/utils"
import { ProfileSection } from "@/components/settings/profile-section"
import { AISection } from "@/components/settings/ai-section"
import { NotificationsSection } from "@/components/settings/notifications-section"
import { PlanSection } from "@/components/settings/plan-section"

type TabId = "perfil" | "ia" | "notificacoes" | "plano"

const tabs: { id: TabId; label: string; icon: LucideIcon; description: string }[] = [
  { id: "perfil", label: "Perfil", icon: User, description: "Seus dados e preferências" },
  { id: "ia", label: "Integração IA", icon: Sparkles, description: "Modelo e comportamento" },
  { id: "notificacoes", label: "Notificações", icon: Bell, description: "O que você quer ouvir" },
  { id: "plano", label: "Plano", icon: CreditCard, description: "Uso e faturamento" },
]

export function SettingsTabs() {
  const [active, setActive] = useState<TabId>("perfil")

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-[240px_1fr] lg:gap-6">
      {/* Mobile horizontal chip tabs */}
      <div
        className="-mx-3 overflow-x-auto px-3 thin-scrollbar sm:-mx-4 sm:px-4 lg:hidden"
        role="tablist"
        aria-label="Seções de configurações"
      >
        <div className="inline-flex gap-1 rounded-xl border border-white/[0.06] bg-white/[0.02] p-1 backdrop-blur-md">
          {tabs.map((t) => {
            const Icon = t.icon
            const isActive = active === t.id
            return (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActive(t.id)}
                className={cn(
                  "relative inline-flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-2 text-[12.5px] font-medium transition-colors",
                  isActive ? "text-foreground" : "text-muted-foreground hover:text-foreground",
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="settings-chip-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-lg bg-white/[0.06] ring-1 ring-inset ring-white/[0.08]"
                  />
                )}
                <Icon
                  className={cn(
                    "relative h-3.5 w-3.5",
                    isActive ? "text-indigo-300" : "text-muted-foreground",
                  )}
                />
                <span className="relative whitespace-nowrap">{t.label}</span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Desktop vertical aside */}
      <aside
        className="hidden space-y-1 self-start rounded-2xl border border-white/[0.06] bg-white/[0.02] p-2 backdrop-blur-md lg:block"
        role="tablist"
        aria-label="Seções de configurações"
      >
        {tabs.map((t) => {
          const Icon = t.icon
          const isActive = active === t.id
          return (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActive(t.id)}
              className={cn(
                "relative flex w-full items-start gap-3 rounded-lg px-3 py-2.5 text-left transition-colors",
                isActive ? "text-foreground" : "text-muted-foreground hover:text-foreground",
              )}
            >
              {isActive && (
                <motion.span
                  layoutId="settings-pill"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  className="absolute inset-0 rounded-lg bg-white/[0.04] ring-1 ring-inset ring-white/[0.06]"
                />
              )}
              <Icon
                className={cn(
                  "relative mt-0.5 h-4 w-4",
                  isActive ? "text-indigo-300" : "text-muted-foreground",
                )}
              />
              <div className="relative">
                <div className="text-[13px] font-medium">{t.label}</div>
                <div className="text-[11px] text-muted-foreground">{t.description}</div>
              </div>
            </button>
          )
        })}
      </aside>

      <motion.div
        key={active}
        initial={{ opacity: 0, y: 8, filter: "blur(6px)" }}
        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        transition={{ duration: 0.35 }}
        className="min-w-0"
      >
        {active === "perfil" && <ProfileSection />}
        {active === "ia" && <AISection />}
        {active === "notificacoes" && <NotificationsSection />}
        {active === "plano" && <PlanSection />}
      </motion.div>
    </div>
  )
}
