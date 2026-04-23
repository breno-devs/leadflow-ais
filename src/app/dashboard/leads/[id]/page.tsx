import { notFound } from "next/navigation"
import { getHistoricoByLeadId, getLeadById } from "@/lib/mock/leads"
import { LeadDetail } from "@/components/leads/lead-detail"

export default async function LeadPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const lead = getLeadById(id)
  if (!lead) notFound()

  const historico = getHistoricoByLeadId(id)
  return <LeadDetail lead={lead} historico={historico} />
}
