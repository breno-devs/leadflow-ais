import type { Metadata } from "next"
import { MarketingShell } from "@/components/marketing/marketing-shell"
import { PricingCards } from "@/components/marketing/pricing-cards"
import { PricingComparison } from "@/components/marketing/pricing-comparison"
import { PricingFaq } from "@/components/marketing/pricing-faq"
import { CtaSection } from "@/components/marketing/cta-section"
import { MeshBackground } from "@/components/login/mesh-background"

export const metadata: Metadata = {
  title: "Planos e preços — LeadFlow AI",
  description:
    "Escolha o plano que acelera o seu pipeline. Starter, Pro e Scale com 14 dias grátis, sem cartão de crédito.",
}

export default function PlanosPage() {
  return (
    <MarketingShell>
      <section className="relative isolate overflow-hidden pb-24 pt-20 md:pt-28">
        <MeshBackground />
        <div className="relative mx-auto w-full max-w-6xl px-5">
          <div className="mx-auto max-w-2xl text-center">
            <div className="text-[11px] uppercase tracking-[0.14em] text-indigo-300">Planos</div>
            <h1 className="mt-3 text-balance text-[40px] font-semibold leading-[1.05] tracking-tight text-gradient md:text-[56px]">
              Preços transparentes. Resultados mensuráveis.
            </h1>
            <p className="mx-auto mt-5 max-w-xl text-[15px] leading-relaxed text-muted-foreground">
              Comece grátis por 14 dias no plano Pro. Migre de plano, pause ou cancele a qualquer
              momento — sem multas ou pegadinhas contratuais.
            </p>
          </div>

          <div className="mt-14">
            <PricingCards />
          </div>
        </div>
      </section>

      <section className="border-t border-white/[0.06] bg-[#0A0C10] py-20">
        <div className="mx-auto w-full max-w-6xl px-5">
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <h2 className="text-[28px] font-semibold tracking-tight text-gradient md:text-[34px]">
              Compare os planos lado a lado
            </h2>
            <p className="mt-3 text-[14px] text-muted-foreground">
              Todos os planos incluem infraestrutura no Brasil, LGPD, 2FA e suporte em português.
            </p>
          </div>
          <PricingComparison />
        </div>
      </section>

      <section className="border-t border-white/[0.06] bg-[#0A0C10] py-20">
        <div className="mx-auto w-full max-w-6xl px-5">
          <PricingFaq />
        </div>
      </section>

      <CtaSection />
    </MarketingShell>
  )
}
