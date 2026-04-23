"use client"

import { useCounter } from "@/hooks/use-counter"
import { formatarDecimal, formatarNumero } from "@/lib/formatters"

interface CounterNumberProps {
  value: number
  decimals?: number
  prefix?: string
  suffix?: string
  className?: string
  duration?: number
}

export function CounterNumber({
  value,
  decimals = 0,
  prefix = "",
  suffix = "",
  className,
  duration = 1200,
}: CounterNumberProps) {
  const current = useCounter(value, { duration, decimals })
  const formatted = decimals > 0 ? formatarDecimal(current, decimals) : formatarNumero(current)
  return (
    <span className={className}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  )
}
