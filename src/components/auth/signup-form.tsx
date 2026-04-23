"use client"

import { useState, type FormEvent } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import { ArrowRight, Briefcase, Eye, EyeOff, Loader2, Lock, Mail, User } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

const fieldVariants = {
  initial: { opacity: 0, y: 10, filter: "blur(6px)" },
  animate: (i: number) => ({
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { delay: 0.1 + i * 0.06, duration: 0.45, ease: [0.25, 0.46, 0.45, 0.94] as const },
  }),
}

export function SignupForm() {
  const router = useRouter()
  const [nome, setNome] = useState("")
  const [empresa, setEmpresa] = useState("")
  const [email, setEmail] = useState("")
  const [senha, setSenha] = useState("")
  const [mostrar, setMostrar] = useState(false)
  const [loading, setLoading] = useState(false)

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => router.push("/dashboard"), 1400)
  }

  return (
    <form
      onSubmit={onSubmit}
      className="w-full max-w-[440px] rounded-2xl border border-white/[0.06] bg-white/[0.02] p-7 backdrop-blur-xl shadow-[0_20px_80px_-20px_rgba(0,0,0,0.6)]"
    >
      <motion.div custom={0} variants={fieldVariants} initial="initial" animate="animate">
        <div className="text-[11px] uppercase tracking-[0.14em] text-indigo-300">Começar grátis</div>
        <h1 className="mt-2 text-[24px] font-semibold tracking-tight text-gradient">
          Crie sua conta em 30 segundos
        </h1>
        <p className="mt-1 text-[13px] text-muted-foreground">
          14 dias de Pro grátis. Sem cartão de crédito.
        </p>
      </motion.div>

      <div className="mt-6 space-y-3.5">
        <motion.div custom={1} variants={fieldVariants} initial="initial" animate="animate">
          <label className="mb-1.5 block text-[12px] font-medium text-muted-foreground">
            Nome completo
          </label>
          <div className="relative">
            <User className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              required
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              placeholder="Marina Costa"
              className="h-10 border-white/[0.08] bg-white/[0.02] pl-9 text-[13px]"
              autoComplete="name"
            />
          </div>
        </motion.div>

        <motion.div custom={2} variants={fieldVariants} initial="initial" animate="animate">
          <label className="mb-1.5 block text-[12px] font-medium text-muted-foreground">
            Empresa
          </label>
          <div className="relative">
            <Briefcase className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              required
              value={empresa}
              onChange={(e) => setEmpresa(e.target.value)}
              placeholder="Flowtech Digital"
              className="h-10 border-white/[0.08] bg-white/[0.02] pl-9 text-[13px]"
              autoComplete="organization"
            />
          </div>
        </motion.div>

        <motion.div custom={3} variants={fieldVariants} initial="initial" animate="animate">
          <label className="mb-1.5 block text-[12px] font-medium text-muted-foreground">
            E-mail corporativo
          </label>
          <div className="relative">
            <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="voce@empresa.com"
              className="h-10 border-white/[0.08] bg-white/[0.02] pl-9 text-[13px]"
              autoComplete="email"
            />
          </div>
        </motion.div>

        <motion.div custom={4} variants={fieldVariants} initial="initial" animate="animate">
          <label className="mb-1.5 block text-[12px] font-medium text-muted-foreground">Senha</label>
          <div className="relative">
            <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              required
              minLength={8}
              type={mostrar ? "text" : "password"}
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              placeholder="Mínimo 8 caracteres"
              className="h-10 border-white/[0.08] bg-white/[0.02] pl-9 pr-10 text-[13px]"
              autoComplete="new-password"
            />
            <button
              type="button"
              onClick={() => setMostrar((v) => !v)}
              className="absolute right-2 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-md text-muted-foreground hover:bg-white/[0.04] hover:text-foreground"
              aria-label={mostrar ? "Ocultar senha" : "Mostrar senha"}
            >
              {mostrar ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
            </button>
          </div>
          <p className="mt-1.5 text-[11px] text-muted-foreground">
            Use pelo menos 8 caracteres com uma letra maiúscula e um número.
          </p>
        </motion.div>

        <motion.div custom={5} variants={fieldVariants} initial="initial" animate="animate" className="pt-2">
          <motion.div whileHover={{ scale: loading ? 1 : 1.01 }} whileTap={{ scale: loading ? 1 : 0.98 }}>
            <Button
              type="submit"
              disabled={loading}
              className="group h-10 w-full gap-2 bg-indigo-500 text-white hover:bg-indigo-400 glow-brand disabled:opacity-80"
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
                    Criando conta...
                  </motion.span>
                ) : (
                  <motion.span
                    key="idle"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="inline-flex items-center gap-2"
                  >
                    Criar conta grátis
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </motion.span>
                )}
              </AnimatePresence>
            </Button>
          </motion.div>
        </motion.div>

        <motion.p
          custom={6}
          variants={fieldVariants}
          initial="initial"
          animate="animate"
          className="text-center text-[11.5px] leading-relaxed text-muted-foreground"
        >
          Ao criar a conta, você concorda com nossos{" "}
          <Link href="/termos" className="text-indigo-300 hover:text-indigo-200">
            Termos de uso
          </Link>{" "}
          e a{" "}
          <Link href="/termos#privacidade" className="text-indigo-300 hover:text-indigo-200">
            Política de privacidade
          </Link>
          .
        </motion.p>

        <motion.div
          custom={7}
          variants={fieldVariants}
          initial="initial"
          animate="animate"
          className="flex items-center py-1 text-[11px] text-muted-foreground"
        >
          <span className="flex-1 border-t border-white/[0.06]" />
          <span className="px-3">ou</span>
          <span className="flex-1 border-t border-white/[0.06]" />
        </motion.div>

        <motion.div custom={8} variants={fieldVariants} initial="initial" animate="animate">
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
      </div>
    </form>
  )
}
