"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useState } from "react"
import { Menu, X } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { Logo } from "@/components/shared/logo"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const nav = [
  { label: "Produto", href: "/#produto" },
  { label: "Planos", href: "/planos" },
  { label: "Clientes", href: "/#clientes" },
  { label: "Termos", href: "/termos" },
]

export function MarketingHeader() {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = "hidden"

    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false)
    }
    window.addEventListener("keydown", onKey)

    return () => {
      document.body.style.overflow = prev
      window.removeEventListener("keydown", onKey)
    }
  }, [open])

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "border-b border-white/[0.06] bg-[#0A0C10]/70 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-5">
        <Link href="/" className="shrink-0" aria-label="LeadFlow AI — home">
          <Logo size="md" />
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Navegação principal">
          {nav.map((item) => {
            const active =
              item.href === "/planos"
                ? pathname === "/planos"
                : item.href === "/termos"
                  ? pathname === "/termos"
                  : false
            return (
              <Link
                key={item.href}
                href={item.href}
                data-active={active}
                prefetch
                className={cn(
                  "nav-underline relative rounded-md px-3 py-1.5 text-[13px] font-medium transition-colors",
                  active
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {active && (
                  <motion.span
                    layoutId="marketing-nav-active"
                    className="absolute inset-0 -z-10 rounded-md bg-white/[0.05]"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
                {item.label}
              </Link>
            )
          })}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <Link
            href="/login"
            prefetch
            className="rounded-md px-3 py-1.5 text-[13px] font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Entrar
          </Link>
          <Button
            asChild
            className="hover-glow h-9 bg-indigo-500 px-4 text-[13px] font-medium text-white hover:bg-indigo-400 glow-brand"
          >
            <Link href="/cadastro" prefetch>Criar conta grátis</Link>
          </Button>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="flex h-9 w-9 items-center justify-center rounded-md border border-white/[0.08] bg-white/[0.02] text-foreground md:hidden"
          aria-label="Abrir menu"
          aria-expanded={open}
        >
          {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="border-t border-white/[0.06] bg-[#0A0C10]/95 backdrop-blur-xl md:hidden"
          >
            <nav className="mx-auto flex max-w-6xl flex-col gap-1 px-5 py-4" aria-label="Navegação mobile">
              {nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="rounded-md px-3 py-2.5 text-[14px] font-medium text-muted-foreground hover:bg-white/[0.04] hover:text-foreground"
                >
                  {item.label}
                </Link>
              ))}
              <div className="mt-2 flex flex-col gap-2 border-t border-white/[0.06] pt-3">
                <Link
                  href="/login"
                  className="rounded-md px-3 py-2.5 text-[14px] font-medium text-foreground hover:bg-white/[0.04]"
                >
                  Entrar
                </Link>
                <Button
                  asChild
                  className="h-10 bg-indigo-500 text-[14px] font-medium text-white hover:bg-indigo-400"
                >
                  <Link href="/cadastro">Criar conta grátis</Link>
                </Button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
