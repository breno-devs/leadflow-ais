"use client"

import { motion } from "framer-motion"
import { Users } from "lucide-react"
import { Button } from "@/components/ui/button"

interface EmptyStateProps {
  title: string
  description: string
  actionLabel?: string
  onAction?: () => void
}

export function EmptyState({ title, description, actionLabel, onAction }: EmptyStateProps) {
  return (
    <motion.div
      initial={{ opacity: 0, filter: "blur(8px)" }}
      animate={{ opacity: 1, filter: "blur(0px)" }}
      transition={{ duration: 0.5 }}
      className="flex flex-col items-center justify-center rounded-2xl border border-white/[0.06] bg-white/[0.02] px-6 py-16 text-center backdrop-blur-md"
    >
      <motion.div
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
        className="mb-4 flex h-14 w-14 items-center justify-center rounded-full border border-indigo-400/30 bg-indigo-500/10"
      >
        <Users className="h-6 w-6 text-indigo-300" />
      </motion.div>
      <h3 className="text-[15px] font-semibold text-foreground">{title}</h3>
      <p className="mt-1 max-w-sm text-[13px] text-muted-foreground">{description}</p>
      {actionLabel && onAction && (
        <Button onClick={onAction} className="mt-5 h-9 bg-indigo-500 text-white hover:bg-indigo-400 glow-brand">
          {actionLabel}
        </Button>
      )}
    </motion.div>
  )
}
