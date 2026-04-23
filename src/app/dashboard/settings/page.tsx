import { PageTransition } from "@/components/animations/page-transition"
import { SettingsTabs } from "@/components/settings/settings-tabs"

export default function SettingsPage() {
  return (
    <PageTransition className="mx-auto max-w-[1200px] space-y-6">
      <div>
        <h1 className="text-[22px] font-semibold tracking-tight text-foreground sm:text-[26px]">
          Configurações
        </h1>
        <p className="mt-1 text-[13px] text-muted-foreground">
          Ajuste perfil, integração com IA, notificações e seu plano.
        </p>
      </div>
      <SettingsTabs />
    </PageTransition>
  )
}
