import type { Metadata } from "next"
import Link from "next/link"
import { Check } from "lucide-react"
import { Logo } from "@/components/shared/logo"
import { MeshBackground } from "@/components/login/mesh-background"
import { SignupForm } from "@/components/auth/signup-form"

export const metadata: Metadata = {
  title: "Criar conta — LeadFlow AI",
  description:
    "Crie sua conta grátis no LeadFlow AI. 14 dias de Pro, sem cartão de crédito. Cancele quando quiser.",
}

const bullets = [
  "Onboarding guiado em poucos minutos",
  "Importação de contatos via CSV ou CRM",
  "IA Copiloto pré-configurada no tom da sua marca",
  "14 dias de Pro — sem cartão de crédito",
]

export default function CadastroPage() {
  return (
    <div className="relative flex min-h-screen w-full overflow-hidden">
      <section className="relative hidden w-1/2 flex-col overflow-hidden border-r border-white/[0.06] bg-[#0A0C10] lg:flex">
        <MeshBackground />
        <div className="relative z-10 flex h-full flex-col justify-between p-10 xl:p-14">
          <Link href="/" aria-label="LeadFlow AI — home">
            <Logo size="lg" />
          </Link>

          <div className="max-w-lg">
            <h2 className="text-balance text-[40px] font-semibold leading-[1.05] tracking-tight text-gradient">
              Comece grátis hoje. Feche mais amanhã.
            </h2>
            <p className="mt-4 max-w-md text-[15px] leading-relaxed text-muted-foreground">
              Junte-se a mais de 320 times comerciais que já substituíram planilhas e processos
              manuais por um funil que aprende com cada conversa.
            </p>

            <ul className="mt-8 space-y-3">
              {bullets.map((b) => (
                <li key={b} className="flex items-center gap-3 text-[13.5px] text-foreground/90">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-emerald-400/25 bg-emerald-500/15">
                    <Check className="h-3 w-3 text-emerald-300" strokeWidth={3} />
                  </span>
                  {b}
                </li>
              ))}
            </ul>

            <div className="mt-10 rounded-2xl border border-white/[0.06] bg-white/[0.02] p-5">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 shrink-0 rounded-full bg-gradient-to-br from-indigo-500 to-sky-500" />
                <div>
                  <div className="text-[13px] font-medium text-foreground">Marina Costa</div>
                  <div className="text-[11.5px] text-muted-foreground">
                    Head Comercial, Flowtech Digital
                  </div>
                </div>
              </div>
              <p className="mt-3 text-[13.5px] leading-relaxed text-foreground/85">
                &ldquo;Em 90 dias, nosso time passou de 42 para 131 reuniões qualificadas por mês.
                O LeadFlow nos permitiu escalar sem abrir novas vagas de SDR.&rdquo;
              </p>
            </div>
          </div>

          <div className="text-[12px] text-muted-foreground">
            Protegido por LGPD · Residência de dados no Brasil
          </div>
        </div>
      </section>

      <section className="relative flex w-full flex-col items-center justify-center p-6 lg:w-1/2">
        <div className="absolute inset-0 bg-grid-fine opacity-[0.4] mask-radial-fade" />

        <div className="relative mb-6 lg:hidden">
          <Link href="/" aria-label="LeadFlow AI — home">
            <Logo size="md" />
          </Link>
        </div>

        <SignupForm />

        <p className="relative mt-6 text-[12.5px] text-muted-foreground">
          Já tem conta?{" "}
          <Link
            href="/login"
            prefetch
            className="text-indigo-300 transition-colors hover:text-indigo-200"
          >
            Fazer login
          </Link>
        </p>
      </section>
    </div>
  )
}
