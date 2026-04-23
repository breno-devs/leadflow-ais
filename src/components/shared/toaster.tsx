"use client"

import { Toaster as SonnerToaster } from "sonner"

export function Toaster() {
  return (
    <SonnerToaster
      position="bottom-right"
      theme="dark"
      toastOptions={{
        classNames: {
          toast:
            "!bg-[#0f1117]/90 !backdrop-blur-md !border !border-white/[0.08] !text-foreground !rounded-xl !shadow-[0_8px_40px_rgba(0,0,0,0.5)]",
          title: "!text-foreground !font-medium",
          description: "!text-muted-foreground",
          success: "!border-[#22C55E]/30",
          error: "!border-[#EF4444]/30",
          warning: "!border-[#F59E0B]/30",
          info: "!border-[#38BDF8]/30",
        },
      }}
    />
  )
}
