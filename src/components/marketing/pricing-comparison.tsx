import { Check, Minus } from "lucide-react"

type Valor = boolean | string

const linhas: { label: string; starter: Valor; pro: Valor; scale: Valor }[] = [
  { label: "Usuários", starter: "Até 3", pro: "Até 15", scale: "Ilimitado" },
  { label: "Leads por mês", starter: "1.000", pro: "25.000", scale: "Ilimitado" },
  { label: "IA Copiloto", starter: "Básico", pro: "v4.2 avançado", scale: "v4.2 + custom model" },
  { label: "Lead scoring contextual", starter: true, pro: true, scale: true },
  { label: "Funil auto-reorganizado", starter: false, pro: true, scale: true },
  { label: "Automações ilimitadas", starter: false, pro: true, scale: true },
  { label: "WhatsApp + e-mail + webchat", starter: false, pro: true, scale: true },
  { label: "Integrações (CRM, ERP)", starter: "2", pro: "Ilimitado", scale: "Ilimitado" },
  { label: "SSO + SCIM", starter: false, pro: false, scale: true },
  { label: "Residência de dados dedicada", starter: false, pro: false, scale: true },
  { label: "SLA", starter: "Básico", pro: "99.9%", scale: "99.95%" },
  { label: "Suporte", starter: "E-mail", pro: "Prioritário", scale: "CSM dedicado" },
]

function Cell({ v }: { v: Valor }) {
  if (typeof v === "boolean") {
    return v ? (
      <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-300">
        <Check className="h-3 w-3" strokeWidth={3} />
      </span>
    ) : (
      <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-white/[0.04] text-muted-foreground">
        <Minus className="h-3 w-3" />
      </span>
    )
  }
  return <span className="text-[13px] text-foreground/90">{v}</span>
}

export function PricingComparison() {
  return (
    <div className="mx-auto w-full max-w-5xl overflow-hidden rounded-2xl border border-white/[0.06] bg-white/[0.015]">
      <div className="overflow-x-auto thin-scrollbar">
        <div className="min-w-[640px]">
          <div className="grid grid-cols-4 gap-4 border-b border-white/[0.06] bg-white/[0.02] px-4 py-4 text-[11px] uppercase tracking-[0.14em] text-muted-foreground sm:px-6">
            <div>Recurso</div>
            <div className="text-center">Starter</div>
            <div className="text-center text-indigo-300">Pro</div>
            <div className="text-center">Scale</div>
          </div>
          <div className="divide-y divide-white/[0.04]">
            {linhas.map((l) => (
              <div
                key={l.label}
                className="grid grid-cols-4 items-center gap-4 px-4 py-3.5 text-[13px] sm:px-6"
              >
                <div className="text-foreground/90">{l.label}</div>
                <div className="text-center">
                  <Cell v={l.starter} />
                </div>
                <div className="text-center">
                  <Cell v={l.pro} />
                </div>
                <div className="text-center">
                  <Cell v={l.scale} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
