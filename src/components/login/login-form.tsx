"use client"

import { useState, type FormEvent } from "react"
import { useRouter } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import { ArrowRight, Eye, EyeOff, Loader2, Lock, Mail } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Logo } from "@/components/shared/logo"

const fieldVariants = {
  initial: { opacity: 0, y: 12, filter: "blur(6px)" },
  animate: (i: number) => ({
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { delay: 0.1 + i * 0.07, duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] as const },
  }),
}

export function LoginForm() {
  const router = useRouter()
  const [email, setEmail] = useState("marina.costa@leadflow.ai")
  const [senha, setSenha] = useState("••••••••••")
  const [mostrar, setMostrar] = useState(false)
  const [loading, setLoading] = useState(false)
  const [focus, setFocus] = useState<"email" | "senha" | null>(null)

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => {
      router.push("/dashboard")
    }, 1400)
  }

  return (
    <motion.form
      onSubmit={onSubmit}
      className="relative w-full max-w-[420px] rounded-2xl border border-white/[0.06] bg-white/[0.02] p-7 backdrop-blur-xl shadow-[0_20px_80px_-20px_rgba(0,0,0,0.6)]"
    >
      <motion.div custom={0} variants={fieldVariants} initial="initial" animate="animate" className="mb-6 hidden lg:block">
        <Logo size="sm" />
      </motion.div>

      <motion.h1
        custom={1}
        variants={fieldVariants}
        initial="initial"
        animate="animate"
        className="text-[22px] font-semibold tracking-tight text-gradient"
      >
        Acesse sua conta
      </motion.h1>
      <motion.p
        custom={2}
        variants={fieldVariants}
        initial="initial"
        animate="animate"
        className="mt-1 text-[13px] text-muted-foreground"
      >
        Continue de onde parou no LeadFlow AI.
      </motion.p>

      <div className="mt-6 space-y-4">
        <motion.div custom={3} variants={fieldVariants} initial="initial" animate="animate">
          <label className="mb-1.5 block text-[12px] font-medium text-muted-foreground">Email</label>
          <div
            className="relative"
            style={{
              boxShadow: focus === "email" ? "0 0 0 1px rgba(99,102,241,0.6), 0 0 24px rgba(99,102,241,0.18)" : "none",
              borderRadius: "0.5rem",
              transition: "box-shadow 0.2s",
            }}
          >
            <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onFocus={() => setFocus("email")}
              onBlur={() => setFocus(null)}
              className="h-10 border-white/[0.08] bg-white/[0.02] pl-9 text-[13px]"
              placeholder="voce@empresa.com"
              autoComplete="email"
            />
          </div>
        </motion.div>

        <motion.div custom={4} variants={fieldVariants} initial="initial" animate="animate">
          <div className="mb-1.5 flex items-center justify-between">
            <label className="block text-[12px] font-medium text-muted-foreground">Senha</label>
            <Link href="#" className="text-[11px] text-indigo-300 hover:text-indigo-200">
              Esqueci minha senha
            </Link>
          </div>
          <div
            className="relative"
            style={{
              boxShadow: focus === "senha" ? "0 0 0 1px rgba(99,102,241,0.6), 0 0 24px rgba(99,102,241,0.18)" : "none",
              borderRadius: "0.5rem",
              transition: "box-shadow 0.2s",
            }}
          >
            <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              type={mostrar ? "text" : "password"}
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              onFocus={() => setFocus("senha")}
              onBlur={() => setFocus(null)}
              className="h-10 border-white/[0.08] bg-white/[0.02] pl-9 pr-10 text-[13px]"
              placeholder="••••••••"
              autoComplete="current-password"
            />
            <button
              type="button"
              onClick={() => setMostrar((v) => !v)}
              className="absolute right-2 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-md text-muted-foreground hover:bg-white/[0.04] hover:text-foreground"
              aria-label={mostrar ? "Ocultar senha" : "Mostrar senha"}
            >
              <AnimatePresence mode="wait" initial={false}>
                {mostrar ? (
                  <motion.span
                    key="off"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.18 }}
                  >
                    <EyeOff className="h-3.5 w-3.5" />
                  </motion.span>
                ) : (
                  <motion.span
                    key="on"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.18 }}
                  >
                    <Eye className="h-3.5 w-3.5" />
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </div>
        </motion.div>

        <motion.div custom={5} variants={fieldVariants} initial="initial" animate="animate">
          <motion.div whileHover={{ scale: loading ? 1 : 1.01 }} whileTap={{ scale: loading ? 1 : 0.98 }}>
            <Button
              type="submit"
              disabled={loading}
              className="h-10 w-full bg-indigo-500 text-white hover:bg-indigo-400 glow-brand disabled:opacity-80"
            >
              <AnimatePresence mode="wait" initial={false}>
                {loading ? (
                  <motion.span
                    key="loading"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="inline-flex items-center gap-2"
                  >
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    Entrando...
                  </motion.span>
                ) : (
                  <motion.span key="idle" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                    Entrar
                  </motion.span>
                )}
              </AnimatePresence>
            </Button>
          </motion.div>
        </motion.div>

        <motion.div
          custom={6}
          variants={fieldVariants}
          initial="initial"
          animate="animate"
          className="relative flex items-center py-1 text-[11px] text-muted-foreground"
        >
          <span className="flex-1 border-t border-white/[0.06]" />
          <span className="px-3">ou</span>
          <span className="flex-1 border-t border-white/[0.06]" />
        </motion.div>

        <motion.div custom={7} variants={fieldVariants} initial="initial" animate="animate">
          <motion.button
            type="button"
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.98 }}
            className="flex h-10 w-full items-center justify-center gap-2.5 rounded-lg border border-white/[0.08] bg-white/[0.02] text-[13px] font-medium text-foreground transition-colors hover:border-white/[0.16] hover:bg-white/[0.05]"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
              <path
                fill="#EA4335"
                d="M12 10.2v3.9h5.4c-.2 1.4-1.7 4-5.4 4-3.3 0-5.9-2.7-5.9-6s2.6-6 5.9-6c1.9 0 3.1.8 3.8 1.5l2.6-2.5C16.9 3.6 14.7 2.7 12 2.7 6.9 2.7 2.8 6.9 2.8 12s4.1 9.3 9.2 9.3c5.3 0 8.8-3.7 8.8-8.9 0-.6-.1-1.1-.2-1.5H12z"
              />
            </svg>
            Continuar com Google
          </motion.button>
        </motion.div>

        {/* Visible signup CTA */}
        <motion.div
          custom={8}
          variants={fieldVariants}
          initial="initial"
          animate="animate"
          className="pt-2"
        >
          <Link
            href="/cadastro"
            prefetch
            className="group flex h-11 w-full items-center justify-between rounded-lg border border-indigo-400/25 bg-indigo-500/[0.06] px-4 text-[13px] font-medium text-foreground transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-400/50 hover:bg-indigo-500/[0.12]"
          >
            <span className="flex items-center gap-2.5">
              <span className="flex h-6 w-6 items-center justify-center rounded-md bg-indigo-500/20 text-indigo-300 transition-colors group-hover:bg-indigo-500/30">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-3.5 w-3.5">
                  <path d="M12 5v14M5 12h14" strokeLinecap="round" />
                </svg>
              </span>
              <span>
                Criar conta grátis
                <span className="ml-1.5 text-muted-foreground">— 14 dias de Pro</span>
              </span>
            </span>
            <ArrowRight className="h-3.5 w-3.5 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-indigo-300" />
          </Link>
          <p className="mt-2.5 text-center text-[11px] text-muted-foreground">
            Sem cartão de crédito. Cancele quando quiser.
          </p>
        </motion.div>
      </div>
    </motion.form>
  )
}
