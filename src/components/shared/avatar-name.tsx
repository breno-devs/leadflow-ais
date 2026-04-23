"use client"

import { cn } from "@/lib/utils"
import { corPorNome, iniciais } from "@/lib/formatters"

interface AvatarNameProps {
  nome: string
  size?: "sm" | "md" | "lg" | "xl"
  className?: string
}

const sizes = {
  sm: "h-8 w-8 text-[11px]",
  md: "h-9 w-9 text-xs",
  lg: "h-12 w-12 text-sm",
  xl: "h-16 w-16 text-lg",
}

export function AvatarName({ nome, size = "md", className }: AvatarNameProps) {
  const cor = corPorNome(nome)
  return (
    <div
      className={cn(
        "flex shrink-0 items-center justify-center rounded-full font-medium font-mono tracking-tight",
        sizes[size],
        className,
      )}
      style={{
        backgroundColor: cor.bg,
        color: cor.fg,
        boxShadow: `inset 0 0 0 1px ${cor.border}`,
      }}
      aria-hidden="true"
    >
      {iniciais(nome)}
    </div>
  )
}
