export type LeadStatus = "novo" | "contato_feito" | "fechado" | "perdido"

export type LeadOrigem = "Instagram" | "LinkedIn" | "Google Ads" | "Indicação" | "Site" | "WhatsApp"

export interface Lead {
  id: string
  nome: string
  telefone: string
  email: string
  empresa: string
  origem: LeadOrigem
  status: LeadStatus
  scoreIA: number
  ultimaAtividade: string
  observacoes: string
  valorEstimado?: number
  tags?: string[]
  criadoEm: string
}

export type AtividadeTipo =
  | "lead_convertido"
  | "ia_resposta"
  | "novo_lead"
  | "mensagem_enviada"
  | "reuniao_agendada"
  | "status_alterado"

export interface Atividade {
  id: string
  tipo: AtividadeTipo
  texto: string
  valor?: string
  tempo: string
  cor: "success" | "info" | "accent" | "warning" | "danger"
  leadId?: string
}

export interface Metrica {
  label: string
  valor: number
  delta: number
  prefixo?: string
  sufixo?: string
  tipo: "leads" | "convertidos" | "conversao" | "receita"
}

export interface PontoGrafico {
  dia: string
  leads: number
  convertidos: number
}

export interface HistoricoItem {
  id: string
  tipo: AtividadeTipo
  titulo: string
  descricao: string
  tempo: string
  autor?: string
}
