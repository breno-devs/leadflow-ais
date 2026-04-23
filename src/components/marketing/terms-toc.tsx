"use client"

import { useEffect, useState } from "react"
import { cn } from "@/lib/utils"

interface TocItem {
  id: string
  label: string
}

export function TermsToc({ items }: { items: TocItem[] }) {
  const [active, setActive] = useState<string>(items[0]?.id ?? "")

  useEffect(() => {
    const handler = () => {
      const offsets = items
        .map((i) => {
          const el = document.getElementById(i.id)
          if (!el) return null
          return { id: i.id, top: el.getBoundingClientRect().top }
        })
        .filter((x): x is { id: string; top: number } => x !== null)

      const visible = offsets.filter((o) => o.top <= 120).sort((a, b) => b.top - a.top)[0]
      if (visible) setActive(visible.id)
    }

    handler()
    window.addEventListener("scroll", handler, { passive: true })
    return () => window.removeEventListener("scroll", handler)
  }, [items])

  return (
    <nav className="sticky top-24 space-y-1" aria-label="Sumário">
      <div className="mb-3 text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
        Sumário
      </div>
      <ul className="space-y-0.5 border-l border-white/[0.06]">
        {items.map((i) => {
          const isActive = active === i.id
          return (
            <li key={i.id}>
              <a
                href={`#${i.id}`}
                className={cn(
                  "-ml-px block border-l-2 py-1.5 pl-4 text-[13px] transition-colors",
                  isActive
                    ? "border-indigo-400 text-foreground"
                    : "border-transparent text-muted-foreground hover:border-white/20 hover:text-foreground",
                )}
              >
                {i.label}
              </a>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
