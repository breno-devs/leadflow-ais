import Link from "next/link"
import { Logo } from "@/components/shared/logo"

const columns = [
  {
    title: "Produto",
    links: [
      { label: "Recursos", href: "/#produto" },
      { label: "Planos", href: "/planos" },
      { label: "Integrações", href: "/#integracoes" },
      { label: "Segurança", href: "/#seguranca" },
    ],
  },
  {
    title: "Empresa",
    links: [
      { label: "Sobre", href: "/#sobre" },
      { label: "Clientes", href: "/#clientes" },
      { label: "Carreiras", href: "/#carreiras" },
      { label: "Contato", href: "mailto:contato@leadflow.ai" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Termos de uso", href: "/termos" },
      { label: "Privacidade", href: "/termos#privacidade" },
      { label: "LGPD", href: "/termos#lgpd" },
      { label: "Cookies", href: "/termos#cookies" },
    ],
  },
]

export function MarketingFooter() {
  return (
    <footer className="relative border-t border-white/[0.06] bg-[#0A0C10]">
      <div className="mx-auto w-full max-w-6xl px-5 py-14">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Logo size="md" />
            <p className="mt-4 max-w-xs text-[13px] leading-relaxed text-muted-foreground">
              A plataforma de qualificação de leads que times comerciais usam para fechar mais
              negócios com menos operação.
            </p>
            <div className="mt-5 flex items-center gap-2 text-[11px] text-muted-foreground">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              Todos os sistemas operacionais
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="mb-3.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                {col.title}
              </h4>
              <ul className="space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link
                      href={l.href}
                      className="text-[13px] text-foreground/80 transition-colors hover:text-foreground"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/[0.06] pt-6 text-[12px] text-muted-foreground md:flex-row md:items-center">
          <span>© {new Date().getFullYear()} LeadFlow AI. Todos os direitos reservados.</span>
          <div className="flex items-center gap-4">
            <span className="font-mono">v4.2.0</span>
            <span className="h-3 w-px bg-white/[0.08]" />
            <span>Feito no Brasil</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
