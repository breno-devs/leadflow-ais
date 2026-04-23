import type { Atividade, Metrica, PontoGrafico } from "@/lib/types"

export const metricas: Metrica[] = [
  { label: "Total de Leads", valor: 1284, delta: 12.4, tipo: "leads" },
  { label: "Leads Convertidos", valor: 347, delta: 8.2, tipo: "convertidos" },
  { label: "Taxa de Conversão", valor: 27.1, delta: 3.6, sufixo: "%", tipo: "conversao" },
  { label: "Receita Estimada", valor: 52400, delta: 21.0, prefixo: "R$ ", tipo: "receita" },
]

export const atividades: Atividade[] = [
  {
    id: "a1",
    tipo: "lead_convertido",
    texto: "Rafaela Mendonça fechou contrato — Plano Pro",
    valor: "R$ 497/mês",
    tempo: "14 minutos atrás",
    cor: "success",
    leadId: "lead_01",
  },
  {
    id: "a2",
    tipo: "ia_resposta",
    texto: "IA gerou resposta para Carlos Figueiredo",
    tempo: "1 hora atrás",
    cor: "info",
    leadId: "lead_02",
  },
  {
    id: "a3",
    tipo: "novo_lead",
    texto: "Novo lead capturado via Instagram — Juliana Carvalho",
    tempo: "2 horas atrás",
    cor: "accent",
    leadId: "lead_03",
  },
  {
    id: "a4",
    tipo: "mensagem_enviada",
    texto: "Mensagem enviada para Mariana Tavares via WhatsApp",
    tempo: "3 horas atrás",
    cor: "info",
    leadId: "lead_05",
  },
  {
    id: "a5",
    tipo: "lead_convertido",
    texto: "Pedro Hashimoto fechou Plano Scale",
    valor: "R$ 1.997/mês",
    tempo: "ontem",
    cor: "success",
    leadId: "lead_04",
  },
  {
    id: "a6",
    tipo: "reuniao_agendada",
    texto: "Reunião agendada com Natália Couto — DentHub",
    tempo: "ontem",
    cor: "warning",
    leadId: "lead_13",
  },
  {
    id: "a7",
    tipo: "ia_resposta",
    texto: "IA qualificou 14 leads do funil automaticamente",
    tempo: "ontem",
    cor: "info",
  },
  {
    id: "a8",
    tipo: "novo_lead",
    texto: "Novo lead capturado via LinkedIn — Fernando Nakamura",
    tempo: "2 dias atrás",
    cor: "accent",
    leadId: "lead_10",
  },
]

export const graficoLeads30d: PontoGrafico[] = [
  { dia: "25/03", leads: 28, convertidos: 6 },
  { dia: "27/03", leads: 32, convertidos: 9 },
  { dia: "29/03", leads: 30, convertidos: 8 },
  { dia: "31/03", leads: 38, convertidos: 10 },
  { dia: "02/04", leads: 42, convertidos: 12 },
  { dia: "04/04", leads: 36, convertidos: 11 },
  { dia: "06/04", leads: 48, convertidos: 14 },
  { dia: "08/04", leads: 44, convertidos: 13 },
  { dia: "10/04", leads: 52, convertidos: 16 },
  { dia: "12/04", leads: 58, convertidos: 18 },
  { dia: "14/04", leads: 55, convertidos: 17 },
  { dia: "16/04", leads: 62, convertidos: 19 },
  { dia: "18/04", leads: 68, convertidos: 22 },
  { dia: "20/04", leads: 72, convertidos: 24 },
  { dia: "22/04", leads: 78, convertidos: 27 },
  { dia: "23/04", leads: 84, convertidos: 31 },
]

export const graficoLeads7d: PontoGrafico[] = graficoLeads30d.slice(-7)
export const graficoLeads90d: PontoGrafico[] = [
  { dia: "jan", leads: 180, convertidos: 42 },
  { dia: "fev", leads: 220, convertidos: 56 },
  { dia: "mar", leads: 310, convertidos: 84 },
  { dia: "abr", leads: 420, convertidos: 118 },
  ...graficoLeads30d.map((p) => ({ dia: p.dia, leads: p.leads, convertidos: p.convertidos })),
]
