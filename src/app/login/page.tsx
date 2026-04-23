"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { Check } from "lucide-react"
import { Logo } from "@/components/shared/logo"
import { MeshBackground } from "@/components/login/mesh-background"
import { FloatingCards } from "@/components/login/floating-cards"
import { LoginForm } from "@/components/login/login-form"

const bullets = [
  "Qualifique leads automaticamente com IA contextual",
  "Receba rascunhos prontos no tom da sua marca para cada lead",
  "Funil que aprende com as suas conversas e evolui com o time",
]

export default function LoginPage() {
  return (
    <div className="relative flex min-h-screen w-full overflow-hidden">
      {/* Left pane */}
      <section className="relative hidden w-1/2 flex-col overflow-hidden border-r border-white/[0.06] bg-[#0A0C10] lg:flex">
        <MeshBackground />

        <div className="relative z-10 flex h-full flex-col justify-between p-10 xl:p-14">
          {/* Top: logo */}
          <motion.div
            initial={{ opacity: 0, y: -12, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.5 }}
          >
            <Link
              href="/"
              aria-label="LeadFlow AI — ir para a home"
              className="inline-block transition-opacity hover:opacity-80"
            >
              <Logo size="lg" />
            </Link>
          </motion.div>

          {/* Middle: hero content */}
          <div className="max-w-lg">
            <motion.h2
              initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="text-balance text-[44px] font-semibold leading-[1.05] tracking-tight text-gradient"
            >
              Automatize. Converta. Escale.
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mt-4 max-w-md text-[15px] leading-relaxed text-muted-foreground"
            >
              A plataforma de qualificação de leads que times comerciais usam para fechar mais
              negócios — com menos operação e mais contexto.
            </motion.p>

            <ul className="mt-7 space-y-3">
              {bullets.map((b, i) => (
                <motion.li
                  key={b}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 0.5 + i * 0.1 }}
                  className="flex items-center gap-3 text-[13.5px] text-foreground/90"
                >
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-indigo-400/30 bg-indigo-500/15">
                    <Check className="h-3 w-3 text-indigo-300" strokeWidth={3} />
                  </span>
                  {b}
                </motion.li>
              ))}
            </ul>

            {/* Notifications preview: now flows BELOW main text */}
            <div className="mt-10">
              <FloatingCards />
            </div>
          </div>

          {/* Bottom: social proof */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 1.1 }}
            className="flex items-center gap-3 text-[12px] text-muted-foreground"
          >
            <div className="flex -space-x-1.5">
              {["Rafaela Mendonça", "Pedro Hashimoto", "Amanda Ribeiro"].map((n) => (
                <div
                  key={n}
                  className="h-6 w-6 rounded-full border-2 border-[#0A0C10] bg-gradient-to-br from-indigo-500 to-sky-500"
                  aria-label={n}
                />
              ))}
            </div>
            <span>
              Usado por times em <span className="text-foreground">+320 empresas</span> no Brasil
            </span>
          </motion.div>
        </div>
      </section>

      {/* Right pane */}
      <section className="relative flex w-full flex-col items-center justify-center p-6 lg:w-1/2">
        <div className="absolute inset-0 bg-grid-fine opacity-[0.4] mask-radial-fade" />

        {/* Mobile logo */}
        <div className="relative mb-6 lg:hidden">
          <Link href="/" aria-label="LeadFlow AI — ir para a home">
            <Logo size="md" />
          </Link>
        </div>

        <LoginForm />
      </section>
    </div>
  )
}
