export function formatarMoeda(valor: number): string {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
    maximumFractionDigits: 0,
  }).format(valor)
}

export function formatarNumero(valor: number): string {
  return new Intl.NumberFormat("pt-BR").format(valor)
}

export function formatarDecimal(valor: number, digitos = 1): string {
  return new Intl.NumberFormat("pt-BR", {
    minimumFractionDigits: digitos,
    maximumFractionDigits: digitos,
  }).format(valor)
}

export function iniciais(nome: string): string {
  const partes = nome.trim().split(/\s+/)
  if (partes.length === 1) return partes[0].slice(0, 2).toUpperCase()
  return (partes[0][0] + partes[partes.length - 1][0]).toUpperCase()
}

// Deterministic color from name
const avatarColors = [
  { bg: "rgba(99,102,241,0.18)", fg: "#A5B4FC", border: "rgba(99,102,241,0.35)" },
  { bg: "rgba(56,189,248,0.18)", fg: "#7DD3FC", border: "rgba(56,189,248,0.35)" },
  { bg: "rgba(34,197,94,0.16)", fg: "#86EFAC", border: "rgba(34,197,94,0.35)" },
  { bg: "rgba(245,158,11,0.18)", fg: "#FCD34D", border: "rgba(245,158,11,0.35)" },
  { bg: "rgba(244,114,182,0.18)", fg: "#F9A8D4", border: "rgba(244,114,182,0.35)" },
  { bg: "rgba(20,184,166,0.18)", fg: "#5EEAD4", border: "rgba(20,184,166,0.35)" },
]

export function corPorNome(nome: string) {
  let hash = 0
  for (let i = 0; i < nome.length; i++) hash = (hash * 31 + nome.charCodeAt(i)) >>> 0
  return avatarColors[hash % avatarColors.length]
}
