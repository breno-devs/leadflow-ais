import type { Metadata } from "next"
import { MarketingShell } from "@/components/marketing/marketing-shell"
import { HeroSection } from "@/components/marketing/hero-section"
import { LogosStrip } from "@/components/marketing/logos-strip"
import { FeaturesSection } from "@/components/marketing/features-section"
import { TestimonialSection } from "@/components/marketing/testimonial-section"
import { CtaSection } from "@/components/marketing/cta-section"

export const metadata: Metadata = {
  title: "LeadFlow AI — Automatize, converta e escale seu pipeline com IA",
  description:
    "A plataforma de qualificação de leads que times comerciais usam para fechar mais negócios — com qualificação contextual, funil inteligente e copiloto no tom da sua marca.",
}

export default function HomePage() {
  return (
    <MarketingShell>
      <HeroSection />
      <LogosStrip />
      <FeaturesSection />
      <TestimonialSection />
      <CtaSection />
    </MarketingShell>
  )
}
