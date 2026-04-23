import type { Metadata } from "next"
import { MarketingShell } from "@/components/marketing/marketing-shell"
import { TermsToc } from "@/components/marketing/terms-toc"

export const metadata: Metadata = {
  title: "Termos de uso — LeadFlow AI",
  description:
    "Conheça os termos de uso, política de privacidade, conformidade LGPD e política de cookies do LeadFlow AI.",
}

const toc = [
  { id: "aceitacao", label: "1. Aceitação" },
  { id: "servico", label: "2. Descrição do serviço" },
  { id: "conta", label: "3. Conta e credenciais" },
  { id: "uso", label: "4. Uso adequado" },
  { id: "assinatura", label: "5. Assinatura e cobrança" },
  { id: "propriedade", label: "6. Propriedade intelectual" },
  { id: "privacidade", label: "7. Privacidade" },
  { id: "lgpd", label: "8. LGPD" },
  { id: "cookies", label: "9. Cookies" },
  { id: "responsabilidade", label: "10. Limitação de responsabilidade" },
  { id: "rescisao", label: "11. Rescisão" },
  { id: "contato", label: "12. Contato" },
]

export default function TermosPage() {
  return (
    <MarketingShell>
      <section className="relative border-b border-white/[0.06] bg-[#0A0C10] pb-14 pt-20 md:pt-28">
        <div className="mx-auto w-full max-w-6xl px-5">
          <div className="max-w-3xl">
            <div className="text-[11px] uppercase tracking-[0.14em] text-indigo-300">Legal</div>
            <h1 className="mt-3 text-balance text-[40px] font-semibold leading-[1.05] tracking-tight text-gradient md:text-[52px]">
              Termos de uso e privacidade
            </h1>
            <p className="mt-5 text-[15px] leading-relaxed text-muted-foreground">
              Este documento descreve as regras de uso da plataforma LeadFlow AI, o tratamento de
              dados pessoais conforme a LGPD e a política de cookies. Em vigor a partir de 1º de
              abril de 2026.
            </p>
            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1 font-mono text-[11px] text-muted-foreground">
              Última atualização: 23/04/2026 · v4.2
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#0A0C10] py-16">
        <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-12 px-5 md:grid-cols-[240px_1fr]">
          <aside className="hidden md:block">
            <TermsToc items={toc} />
          </aside>

          <article className="max-w-3xl">
            <Section id="aceitacao" title="1. Aceitação dos termos">
              <p>
                Ao acessar ou utilizar a plataforma LeadFlow AI (&ldquo;Plataforma&rdquo;), você
                declara ter lido, compreendido e concordado integralmente com estes Termos de uso.
                Caso não concorde, não utilize a Plataforma.
              </p>
              <p>
                Estes termos se aplicam tanto ao usuário individual quanto à empresa contratante
                (&ldquo;Cliente&rdquo;), que é responsável pelo uso feito por seus colaboradores.
              </p>
            </Section>

            <Section id="servico" title="2. Descrição do serviço">
              <p>
                A LeadFlow AI é uma plataforma de automação de vendas e qualificação de leads
                assistida por inteligência artificial. A Plataforma é oferecida em modelo SaaS
                (Software as a Service) e inclui módulos de captura, scoring, funil, automações e
                relatórios.
              </p>
              <p>
                Podemos, a qualquer momento, alterar, suspender ou descontinuar funcionalidades,
                notificando os usuários com razoável antecedência.
              </p>
            </Section>

            <Section id="conta" title="3. Conta e credenciais">
              <p>
                Para usar a Plataforma você deve criar uma conta fornecendo informações verídicas e
                atualizadas. Você é responsável por manter a confidencialidade da sua senha e por
                todas as atividades realizadas com a sua conta.
              </p>
              <p>
                Recomendamos fortemente a ativação da autenticação em dois fatores (2FA). Nos
                notifique imediatamente em caso de uso não autorizado da sua conta.
              </p>
            </Section>

            <Section id="uso" title="4. Uso adequado">
              <p>É vedado utilizar a Plataforma para:</p>
              <ul>
                <li>Envio de mensagens comerciais não solicitadas (&ldquo;spam&rdquo;);</li>
                <li>Violação de leis aplicáveis, direitos de terceiros ou direitos autorais;</li>
                <li>Tentativa de acesso não autorizado a sistemas, contas ou dados;</li>
                <li>Engenharia reversa, cópia ou redistribuição do software.</li>
              </ul>
            </Section>

            <Section id="assinatura" title="5. Assinatura, cobrança e cancelamento">
              <p>
                A contratação ocorre por assinatura mensal ou anual, conforme plano escolhido
                (Starter, Pro ou Scale). O Cliente autoriza a cobrança recorrente no método de
                pagamento cadastrado.
              </p>
              <p>
                O cancelamento pode ser realizado a qualquer momento pelo painel de configurações.
                O acesso permanece ativo até o fim do ciclo já pago. Não há reembolso proporcional
                para períodos já cobrados, exceto quando exigido por lei.
              </p>
            </Section>

            <Section id="propriedade" title="6. Propriedade intelectual">
              <p>
                Todos os direitos de propriedade intelectual sobre a Plataforma, incluindo
                software, marcas, layouts e documentação, são da LeadFlow AI ou de seus
                licenciadores. O conteúdo inserido pelo Cliente permanece de sua propriedade.
              </p>
              <p>
                Concedemos ao Cliente uma licença limitada, não exclusiva e intransferível para uso
                da Plataforma durante a vigência do contrato.
              </p>
            </Section>

            <Section id="privacidade" title="7. Política de privacidade">
              <p>
                Levamos a privacidade a sério. Coletamos apenas dados necessários à prestação do
                serviço: dados cadastrais, dados operacionais (leads, conversas, interações) e
                dados técnicos (logs, IP, user agent).
              </p>
              <p>
                Os dados são armazenados em infraestrutura no Brasil (São Paulo), criptografados em
                repouso (AES-256) e em trânsito (TLS 1.3). Não comercializamos dados pessoais e não
                os utilizamos para treinamento de modelos de IA.
              </p>
            </Section>

            <Section id="lgpd" title="8. Conformidade com a LGPD">
              <p>
                A LeadFlow AI atua como operadora dos dados pessoais tratados no escopo da
                Plataforma, nos termos da Lei nº 13.709/2018 (LGPD). O Cliente é o controlador dos
                dados dos seus leads e colaboradores.
              </p>
              <p>
                Garantimos os direitos dos titulares: acesso, correção, anonimização, portabilidade
                e eliminação. Solicitações podem ser feitas em{" "}
                <a href="mailto:dpo@leadflow.ai" className="text-indigo-300 hover:text-indigo-200">
                  dpo@leadflow.ai
                </a>
                . Nosso Encarregado (DPO) responderá em até 15 dias úteis.
              </p>
            </Section>

            <Section id="cookies" title="9. Política de cookies">
              <p>
                Utilizamos cookies essenciais (autenticação, segurança) e analíticos (métricas de
                uso anonimizadas). Cookies de marketing são opcionais e podem ser aceitos ou
                recusados no banner de consentimento.
              </p>
              <p>Você pode revogar o consentimento a qualquer momento nas preferências da conta.</p>
            </Section>

            <Section id="responsabilidade" title="10. Limitação de responsabilidade">
              <p>
                A Plataforma é fornecida &ldquo;como está&rdquo;. Envidamos esforços comerciais
                razoáveis para manter disponibilidade de 99,9% (Pro) e 99,95% (Scale). A LeadFlow
                AI não se responsabiliza por lucros cessantes, danos indiretos ou resultados
                comerciais esperados pelo Cliente.
              </p>
              <p>
                Nossa responsabilidade total, a qualquer título, fica limitada ao valor pago pelo
                Cliente nos 12 meses anteriores ao evento.
              </p>
            </Section>

            <Section id="rescisao" title="11. Rescisão">
              <p>
                Podemos suspender ou encerrar o acesso em caso de violação destes Termos,
                inadimplência superior a 30 dias, ou uso abusivo da Plataforma. Em qualquer caso,
                o Cliente poderá exportar seus dados em formato CSV nos 30 dias seguintes à
                rescisão.
              </p>
            </Section>

            <Section id="contato" title="12. Contato">
              <p>
                Dúvidas sobre estes Termos podem ser enviadas para{" "}
                <a
                  href="mailto:juridico@leadflow.ai"
                  className="text-indigo-300 hover:text-indigo-200"
                >
                  juridico@leadflow.ai
                </a>
                . Para assuntos de privacidade, escreva para{" "}
                <a href="mailto:dpo@leadflow.ai" className="text-indigo-300 hover:text-indigo-200">
                  dpo@leadflow.ai
                </a>
                .
              </p>
              <p className="text-muted-foreground">
                LeadFlow Tecnologia Ltda. · CNPJ 52.148.339/0001-04 · Av. Paulista, 1636 · São
                Paulo/SP
              </p>
            </Section>
          </article>
        </div>
      </section>
    </MarketingShell>
  )
}

function Section({
  id,
  title,
  children,
}: {
  id: string
  title: string
  children: React.ReactNode
}) {
  return (
    <section id={id} className="scroll-mt-24 border-b border-white/[0.06] py-10 first:pt-0 last:border-b-0">
      <h2 className="text-[22px] font-semibold tracking-tight text-foreground md:text-[24px]">
        {title}
      </h2>
      <div className="prose-terms mt-4 space-y-4 text-[14.5px] leading-relaxed text-foreground/85 [&_a]:underline-offset-2 [&_ul]:ml-5 [&_ul]:list-disc [&_ul]:space-y-1.5">
        {children}
      </div>
    </section>
  )
}
