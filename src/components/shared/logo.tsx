import { cn } from "@/lib/utils"

interface LogoProps {
  className?: string
  showWord?: boolean
  size?: "sm" | "md" | "lg"
}

const sizeMap = {
  sm: { box: "h-6 w-6", text: "text-sm" },
  md: { box: "h-8 w-8", text: "text-[15px]" },
  lg: { box: "h-10 w-10", text: "text-lg" },
}

export function Logo({ className, showWord = true, size = "md" }: LogoProps) {
  const s = sizeMap[size]
  return (
    <div className={cn("inline-flex items-center gap-2.5", className)}>
      <div
        className={cn(
          "relative flex items-center justify-center rounded-lg",
          "bg-gradient-to-br from-indigo-500 to-indigo-700",
          "shadow-[0_0_24px_rgba(99,102,241,0.35)]",
          s.box,
        )}
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          className="h-[55%] w-[55%] text-white"
          aria-hidden="true"
          strokeWidth="2.2"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M3 12h4l3-8 4 16 3-8h4" />
        </svg>
        <span className="pointer-events-none absolute inset-0 rounded-lg ring-1 ring-inset ring-white/15" />
      </div>
      {showWord && (
        <span className={cn("font-semibold tracking-tight text-foreground", s.text)}>
          LeadFlow<span className="text-indigo-400"> AI</span>
        </span>
      )}
    </div>
  )
}
